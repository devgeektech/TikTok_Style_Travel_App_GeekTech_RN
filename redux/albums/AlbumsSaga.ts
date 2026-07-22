import { isIos } from "./../../helpers/common"
import { ReturnCode } from "ffmpeg-kit-react-native"
import { albumSelectors } from "@redux/albums/AlbumsSelectors"
import { categories } from "./../../api/Endpoint"
import { decode } from "base64-arraybuffer"
import fs, { DocumentDirectoryPath } from "react-native-fs"
import { authSelectors } from "./../auth/AuthSelectors"
import { postSelectors } from "./../posts/PostSelectors"
import { UserSelector } from "./../user/UserSelector"
import {
  editAlbumFailed,
  editAlbumSuccess,
  getUserAlbumsFailed,
  getUserAlbumsStart,
  getUserAlbumsSuccess,
  postLikeDislikeFailed,
  postLikeDislikeSuccess,
  updateAlbumProgress,
  uploadAlbumFailed,
  uploadAlbumSuccess,
  setPostThumbnail,
  setRecommendedLocations,
  setCurrentlyUploading,
  setEnableButton,
  setRefreshLoading,
} from "./AlbumsActions"
import { IAlbumTypes } from "./IAlbumsTypes"
import { trendingNowPostLikeDislike } from "@redux/posts/PostActions"
import { setCommunityPostLikeDisLike } from "@redux/community/CommunityActions"
import { spotProfilePostLikeDislike } from "@redux/spotProfile/SpotProfileActions"
import { USER } from "@api/Endpoint"
import { axiosInstance } from "@api/axios"
import { call, put, takeLatest, select, all, takeEvery } from "redux-saga/effects"
import {
  getAllTrimmedVideo,
  getFilesFromPost,
  getThumbnailFromVideoAndUpload,
  trimVideo,
  uniqueKey,
  getVideoInfo,
  getSuggestedPlaces,
  getAllUploadedVideos,
  getStorageFiles,
} from "@helpers/common"
import { createPostFailed, createPostProgress, updatePostProgress } from "@redux/posts/PostActions"
import { IFileType, params, s3, uploadThumnail, uploadVideo } from "@helpers/s3_upload"
import NavigationService from "@navigation/NavigationService"
import { categoriesSelectors } from "@redux/categories/CategorySelectors"
import { categoryProgress } from "@redux/categories/CategoryActions"
import { useDispatch } from "react-redux"
import { createThumbnail } from "react-native-create-thumbnail"
import { runAdjustEvent } from "@helpers/UtilsHelper"

function* getUserAlbums(actions: any) {
  try {
    yield put(getUserAlbumsStart())
    const res = yield call(axiosInstance.get, USER.USER_ALBUM)
    const { data = [] } = res || {}
    yield put(getUserAlbumsSuccess(data))
  } catch (err) {
    console.log("ERROR ===========> ", err)
    yield put(getUserAlbumsFailed())

    alert("Unable to process your request!")
  }
}
function* setLikedStatus(actions: any) {
  try {
    const { post_id, user_id, albumId, fromTrending, fromCommunity, fromDiscover } = actions.payload
    const request = { post_id, user_id, album_id: albumId }
    const res = yield call(axiosInstance.post, USER.LIKE_DISLIKE, request)
    const currentUser = yield select(UserSelector.currentUser)
    if (res?.data) {
      if (fromCommunity == true) {
        const payload = {
          data: res?.data,
          postId: post_id,
          currentUser,
        }
        yield put(setCommunityPostLikeDisLike(payload))
      } else {
        const payload = {
          data: res?.data,
          postId: post_id,
          albumId,
          currentUser,
          fromTrending,
        }
        if (fromTrending && fromTrending == true) {
          yield put(trendingNowPostLikeDislike(payload))
        } else if (fromDiscover && fromDiscover == true) {
          yield put(spotProfilePostLikeDislike(payload))
        } else {
          yield put(postLikeDislikeSuccess(payload))
        }
      }
    } else {
      console.log("ENtrA 1")
      yield put(postLikeDislikeFailed())
    }
  } catch (err) {
    console.log("ENtrA 2")
    console.log(err)

    yield put(postLikeDislikeFailed())
    alert("Unable to process your request!")
  }
}

function* uploadAlbumStart(action) {
  const { dispatch } = action.payload

  try {
    const albumPosting = yield select(albumSelectors.newAlbum)
    const currentUserId = yield select(authSelectors.currentUserID)
    const categories = yield select(categoriesSelectors.categoryList)
    yield put(setCurrentlyUploading(true))
    yield put(setEnableButton(false))
    NavigationService.navigate("AddContentSuccessScreen")

    const progressTotal = 4 //generate Thumbnail + upload thumbnail + Trimming all the videos + uploading videos + finishing request
    let currentProgress = 0

    yield put(
      updateAlbumProgress({
        current: currentProgress,
        total: progressTotal,
        title: "Generating thumbnails",
      }),
    )

    currentProgress++
    yield put(
      updateAlbumProgress({
        current: currentProgress,
        total: progressTotal,
        title: "Uploading thumbnails",
      }),
    )

    const storageFiles = yield call(getStorageFiles, albumPosting.posts, currentUserId)

    setTimeout(
      () => {
        dispatch(setEnableButton(true))
      },
      isIos() ? 5000 : 10000,
    )

    yield call(getAllUploadedVideos, storageFiles, async (uploadFiles) => {
      console.log("uploadFiles ", uploadFiles)

      currentProgress++
      dispatch(
        updateAlbumProgress({
          current: currentProgress,
          total: progressTotal,
          title: `Uploading Videos`,
        }),
      )
      currentProgress++
      dispatch(
        updateAlbumProgress({
          current: currentProgress,
          total: progressTotal,
          title: `Creating Album`,
        }),
      )

      console.log("CREATING THE ALBUM")

      const uploadedContent: Array<any> = []
      if (uploadFiles?.length) {
        uploadFiles.map((_file, index) => {
          uploadedContent.push({
            description: "",
            categories: [],
            location: "",
            file: `${_file?.Location}`,
          })
        })
      }
      const _posts: Array<any> = [...uploadedContent]

      //setting up categories
      for (let i = 0; i < albumPosting.posts?.length; i++) {
        const catsArr: Array<number> = []

        if (albumPosting.posts?.[i]?.categories?.size !== 0) {
          categories?.map((cat) => {
            if (albumPosting.posts?.[i]?.categories.includes(cat?.category_id)) {
              catsArr.push(cat?.category_id)
            }
          })
        } else {
          return alert("Please select at least 1 category for each video")
        }

        if (
          albumPosting.posts[i]?.google_place_id === "" ||
          albumPosting.posts[i]?.google_place_id === undefined
        )
          return alert("Location must not be empty")

        _posts[i].categories = [...catsArr]
        _posts[i].name = albumPosting.posts[i].name
        _posts[i].google_place_id = albumPosting.posts[i].google_place_id
        _posts[i].longitude = albumPosting.posts[i].longitude
        _posts[i].latitude = albumPosting.posts[i].latitude
        _posts[i].description = albumPosting.posts[i].description
        _posts[i].thumbnail_url = albumPosting.posts[i].thumbnail_url
        _posts[i].level = albumPosting.posts[i].level
        _posts[i].is_landscape = albumPosting.posts[i].is_landscape
        _posts[i].filter = albumPosting.posts[i].filter
        _posts[i].song_end = albumPosting.posts[i].song_end
        _posts[i].song_start_time = albumPosting.posts[i].song_start_time
        _posts[i].song_volume_time = albumPosting.posts[i].song_volume_time
        _posts[i].video_volume = albumPosting.posts[i].video_volume
        _posts[i].song = albumPosting.posts[i].song
        _posts[i].song_id = albumPosting.posts[i]?.song?.song_id
      }

      const requestObject = {
        days: albumPosting.days,
        title: albumPosting.title,
        thumbnail: _posts[0].thumbnail_url,
        posts: _posts,
      }

      dispatch(createPostProgress({ requestObject, uploadFiles, dispatch }))

      currentProgress++
      dispatch(
        updateAlbumProgress({
          current: currentProgress,
          total: progressTotal,
          title: "Album Created",
        }),
      )
      dispatch(uploadAlbumSuccess())
      //Adjust event
      runAdjustEvent("sl3x7n")
    })
  } catch (err) {
    console.log("TRIMMING FINISHED", err)
    yield put(setCurrentlyUploading(false))
    dispatch(setEnableButton(true))
    yield put(uploadAlbumFailed())
  }
}

function* editAlbum(actions) {
  try {
    const { albumId, dispatch } = actions.payload

    const albumPosting = yield select(albumSelectors.newAlbum)
    const currentUserId = yield select(authSelectors.currentUserID)

    const categories = yield select(categoriesSelectors.categoryList)
    yield put(setCurrentlyUploading(true))
    yield put(setEnableButton(false))
    NavigationService.navigate("AddContentSuccessScreen")

    const progressTotal = 3 //Trimming all the videos + uploading videos + finishing request
    let currentProgress = 0

    yield put(
      updateAlbumProgress({
        current: currentProgress,
        total: progressTotal,
        title: "Generating thumbnails",
      }),
    )

    currentProgress++
    yield put(
      updateAlbumProgress({
        current: currentProgress,
        total: progressTotal,
        title: "Uploading thumbnails",
      }),
    )

    const storageFiles = yield call(getStorageFiles, albumPosting.posts, currentUserId)
    setTimeout(
      () => {
        dispatch(setEnableButton(true))
      },
      isIos() ? 5000 : 10000,
    )

    currentProgress++
    dispatch(
      updateAlbumProgress({
        current: currentProgress,
        total: progressTotal,
        title: `Updating Album`,
      }),
    )
    yield call(getAllUploadedVideos, storageFiles, async (uploadFiles) => {
      console.log(uploadFiles)

      const uploadedContent: Array<any> = []
      if (uploadFiles?.length) {
        uploadFiles.map((_file, index) => {
          uploadedContent.push({
            description: "",
            categories: [],
            location: "",
            file: `${_file?.Location}`,
          })
        })
      }
      const _posts: Array<any> = [...uploadedContent]

      //setting up categories
      for (let i = 0; i < albumPosting.posts?.length; i++) {
        const catsArr: Array<number> = []

        if (albumPosting.posts?.[i]?.categories?.size !== 0) {
          categories?.map((cat) => {
            if (albumPosting.posts?.[i]?.categories.includes(cat?.category_id)) {
              catsArr.push(cat?.category_id)
            }
          })
        } else {
          return alert("Please select at least 1 category for each video")
        }

        if (
          albumPosting.posts[i]?.google_place_id === "" ||
          albumPosting.posts[i]?.google_place_id === undefined
        )
          return alert("Location must not be empty")

        _posts[i].categories = [...catsArr]
        _posts[i].name = albumPosting.posts[i].name
        _posts[i].google_place_id = albumPosting.posts[i].google_place_id
        _posts[i].longitude = albumPosting.posts[i].longitude
        _posts[i].latitude = albumPosting.posts[i].latitude
        _posts[i].description = albumPosting.posts[i].description
        _posts[i].thumbnail_url = albumPosting.posts[i].thumbnail_url
        _posts[i].level = albumPosting.posts[i].level
        _posts[i].is_landscape = albumPosting.posts[i].is_landscape
        _posts[i].filter = albumPosting.posts[i].filter
        _posts[i].song_end = albumPosting.posts[i].song_end
        _posts[i].song_start_time = albumPosting.posts[i].song_start_time
        _posts[i].song_volume_time = albumPosting.posts[i].song_volume_time
        _posts[i].video_volume = albumPosting.posts[i].video_volume
        _posts[i].song = albumPosting.posts[i].song
        _posts[i].song_id = albumPosting.posts[i]?.song?.song_id
      }

      const requestObject = {
        album: {
          album_name: albumPosting.title,
          album_id: albumId,
          days: albumPosting.days,
          thumbnail: _posts[0].thumbnail_url,
        },
        newPosts: [..._posts],
      }

      dispatch(updatePostProgress({ requestObject, uploadFiles, dispatch }))

      currentProgress++
      dispatch(
        updateAlbumProgress({
          current: currentProgress,
          total: progressTotal,
          title: "Album Edited",
        }),
      )
      dispatch(editAlbumSuccess())
    })
  } catch (err) {
    console.log("TRIMMING FINISHED", err)
    yield put(setCurrentlyUploading(false))
    yield put(setEnableButton(true))
    yield put(editAlbumFailed())
  }
}

function* uploadThumbnail(action) {
  try {
    const { post, dispatch, index } = action.payload
    const currentUserId = yield select(authSelectors.currentUserID)

    const _filePath = DocumentDirectoryPath + `/${uniqueKey()}` + ".jpg"

    if (isIos()) {
      yield call(getThumbnailFromVideoAndUpload, post.file, _filePath, async (session) => {
        const returnCode = await session.getReturnCode()
        if (ReturnCode.isSuccess(returnCode)) {
          //UPLOAD IMAGE
          const response = await uploadThumnail(_filePath, currentUserId)
          dispatch(
            setPostThumbnail({ selectedVideoIndex: index, thumbnail_url: response.Location }),
          )
        }
      })
    } else {
      setTimeout(async () => {
        console.log("entra android", post)
        const createLocalImg = await createThumbnail({ url: post.file.key, timeStamp: 1000 })
        console.log("createLocalImg", createLocalImg)

        const response = await uploadThumnail(createLocalImg.path, currentUserId)

        dispatch(setPostThumbnail({ selectedVideoIndex: index, thumbnail_url: response.Location }))
      }, 3000)
    }
  } catch (error) {
    console.log("error uploading thumbnail", error)
  }
}
function* getRecommendedLocations(action) {
  try {
    const { post, dispatch, index } = action.payload
    console.log("post ", post)
    const _filePath = post?.file?.uri
    const nearByLock = yield select(postSelectors.nearByLock)
    if (nearByLock == false) {
      console.log("nearBy lock is false")
      yield call(getVideoInfo, _filePath, async (session) => {
        const information = await session.getMediaInformation()
        console.log("information ", information)
        console.log("video information", information.getTags())
        const info = information.getTags()
        if (info?.location && info?.location !== "") {
          const location = info?.location
          const locationSplitted = info?.location.split(/[+-]/)
          const latIndexOf = location.indexOf(locationSplitted[1])
          const lngIndexOf = location.indexOf(locationSplitted[2])

          const lat = `${location.substring(latIndexOf - 1, latIndexOf)}${locationSplitted[1]}`
          const lng = `${location.substring(lngIndexOf - 1, lngIndexOf)}${locationSplitted[2]}`

          console.log("location ", info?.location)
          console.log("lat ", lat)
          console.log("lng ", lng)

          const { data } = await getSuggestedPlaces(parseFloat(lat), parseFloat(lng))
          if (data) {
            const { results = [] } = data
            if (results.length > 2) {
              dispatch(
                setRecommendedLocations({
                  selectedVideoIndex: index,
                  recommendedLocations: results.slice(1, 5),
                }),
              )
            } else {
              dispatch(
                setRecommendedLocations({
                  selectedVideoIndex: index,
                  recommendedLocations: results.slice(0, 5),
                }),
              )
            }
          }
        }
      })
    } else {
      dispatch(
        setRecommendedLocations({
          selectedVideoIndex: index,
          recommendedLocations: [],
        }),
      )
    }
  } catch (err) {
    console.log("error ", err)
  }
}

function* refreshAlbums() {
  try {
    yield put(setRefreshLoading(true))
    const res = yield call(axiosInstance.get, USER.USER_ALBUM)
    const { data = [] } = res || {}
    yield put(getUserAlbumsSuccess(data))
    yield put(setRefreshLoading(false))
  } catch (err) {
    yield put(setRefreshLoading(false))
  }
}

export function* AlbumsSaga() {
  yield takeLatest(IAlbumTypes.GET_USER_ALBUMS, getUserAlbums)
  yield takeLatest(IAlbumTypes.POST_LIKED_STATUS, setLikedStatus)
  yield takeLatest(IAlbumTypes.UPLOAD_ALBUM_START, uploadAlbumStart)
  yield takeLatest(IAlbumTypes.EDIT_ALBUM_START, editAlbum)
  yield takeLatest(IAlbumTypes.UPLOAD_THUMBNAIL, uploadThumbnail)
  yield takeLatest(IAlbumTypes.GET_RECOMMENDED_LOCATIONS, getRecommendedLocations)
  yield takeLatest(IAlbumTypes.REFRESH_ALBUM, refreshAlbums)
}
