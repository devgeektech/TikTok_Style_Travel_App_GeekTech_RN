import { call, put, takeLatest, delay, select } from "redux-saga/effects"
import { getUserAlbums, setCurrentlyUploading } from "@redux/albums/AlbumsActions"
import { posts, LOCKS, SPOT_PROFILE } from "@api/Endpoint"
import { IPostTypes } from "./IPostTypes"
import {
  createPostFailed,
  createPostSuccess,
  updatePostFailed,
  updatePostSuccess,
  setPostLoading,
  setTrendingNowContent,
  setTrendingNowLoading,
  optimiseCreatedVideos,
  setTrendingNowPage,
  setMoreContent,
  setEndReached,
  setNearByLock,
  setMapPostContent,
  setActivityAttractions,
  setActivityContent,
} from "./PostActions"
import { optimizeVideos } from "@helpers/common"
import { deleteAlbumStart, setSearchUserLoading } from "@redux/user/UserActions"
import { axiosInstance } from "@api/axios"
import NavigationService from "@navigation/NavigationService"
import { UserSelector } from "@redux/user/UserSelector"
import { albumSelectors } from "@redux/albums/AlbumsSelectors"

function* createPost(actions: any) {
  try {
    const { requestObject, uploadFiles, dispatch } = actions.payload || {}
    const albumPosting = yield select(albumSelectors.newAlbum)
    const res = yield call(axiosInstance.post, posts.CREATE_POST, requestObject)

    if (res?.data) {
      yield put(
        optimiseCreatedVideos({
          createdPosts: res.data?.createdPosts,
          uploadFiles,
          localPosts: albumPosting.posts,
          dispatch,
        }),
      )
      yield put(createPostSuccess(res?.data))
    } else {
      alert("Unable to process your request!")
      yield put(createPostFailed())
    }
  } catch (err) {
    alert("Unable to process your request!")
    yield put(createPostFailed())
  }
}

function* updatePost(actions: any) {
  try {
    const { requestObject, uploadFiles, dispatch } = actions.payload || {}
    const albumPosting = yield select(albumSelectors.newAlbum)
    console.log("here is ", albumPosting)
    const res = yield call(axiosInstance.put, posts.UPDATE_POST, requestObject)
    if (res.data) {
      yield put(
        optimiseCreatedVideos({
          createdPosts: res.data.data.createdPosts,
          uploadFiles,
          localPosts: albumPosting.posts,
          dispatch,
        }),
      )
      yield put(getUserAlbums())
      yield put(updatePostSuccess(res?.data))
    } else {
      alert("Unable to process your request!")
      yield put(updatePostFailed())
    }
  } catch (err) {
    alert("Unable to process your request!")
    yield put(updatePostFailed())
  }
}

function* deletePost(actions: any) {
  try {
    yield put(setPostLoading(true))
    const request: any = actions.payload || {}
    const res = yield call(axiosInstance.delete, posts.DELETE_POST, { data: request })
    if (res.data) {
      if (request.count == 0) {
        NavigationService.goBack()
        yield put(deleteAlbumStart({ tripId: actions.payload.album_id }))
      }
      yield put(getUserAlbums())
      yield put(setPostLoading(false))
      alert("Video has been deleted!")
    } else {
      yield put(setPostLoading(false))
      yield put(updatePostFailed())
      alert("Unable to process your request!")
    }
  } catch (err) {
    yield put(setPostLoading(false))
    yield put(updatePostFailed())
    alert("Unable to process your request!")
  }
}

function* getTrendingNowContent(action: any) {
  try {
    const { category_id, page } = action.payload
    const res = yield call(axiosInstance.get, posts.GET_TRENDING_NOW_CONTENT, {
      params: { category_id: category_id, page: page },
    })
    const { data = [] } = res || {}
    yield put(setTrendingNowLoading(false))
    console.log("data ", data)
    if (res.data.length > 0) {
      const currentUser = yield select(UserSelector.currentUser)
      yield put(setTrendingNowContent(res.data))
      // NavigationService.push("CommunityDetailScreen", {
      //   communityItem: { posts: res.data },
      //   fromTrending: true,
      //   pagination: true,
      //   category_id: category_id,
      // })

      NavigationService.navigate("ContentViewScreen", {
        fromTrending: true,
        profileData: currentUser,
        user_id: currentUser.user_id,
        posts: res.data,
        spotData: res.data,
      })
    }
  } catch (err) {
    alert("Unable to process your request!")
    yield put(setTrendingNowLoading(false))
  }
}
function* getSpotProfileContent(action: any) {
  try {
    // yield put(setTrendingNowLoading(true))
    yield put(setSearchUserLoading(true))
    const {
      country_id,
      region_id,
      city_id,
      province_id,
      spot_id,
      place_id,
      onlyVertical,
      initialPost,
      spotData,
    } = action.payload

    const res = yield call(axiosInstance.get, posts.GET_SPOT_PROFILE_VIDEOS, {
      params: {
        country_id: country_id,
        region_id: region_id,
        city_id: city_id,
        province_id: province_id,
        spot_id: spot_id,
        place_id: place_id,
      },
    })
    const { data = [] } = res || {}

    let check = false
    if (res.data.length > 0) {
      res.data.forEach((element) => {
        if (element.posts?.length > 0) {
          check = true
        }
      })

      const currentUser = yield select(UserSelector.currentUser)
      if (check == true) {
        if (onlyVertical) {
          let posts = data[0].posts

          if (initialPost) {
            const objIndex = posts?.findIndex((obj) => obj.post_id == initialPost?.post_id)
            if (objIndex > -1) {
              posts?.splice(objIndex, 1)
            }
            posts.unshift(initialPost)
          }
          yield put(setSearchUserLoading(false))
          NavigationService.push("ContentViewScreen", {
            fromTrending: true,
            profileData: currentUser,
            user_id: currentUser.user_id,
            posts,
            spotData: spotData,
          })
        } else {
          yield put(setTrendingNowContent(res.data))
          yield put(setSearchUserLoading(false))
          NavigationService.navigate("CommunityDetailScreen", {
            communityItem: { posts: res.data },
            fromTrending: true,
            spotData: spotData,
          })
        }
      }

      // NavigationService.push("ContentViewScreen", {
      //   fromTrending: true,
      //   profileData: currentUser,
      //   user_id: currentUser.user_id,
      //   posts: res.data,
      // })
      yield put(setSearchUserLoading(false))
      yield put(setTrendingNowLoading(false))
    }

    yield put(setTrendingNowContent(data))
    yield put(setTrendingNowLoading(false))
    yield put(setSearchUserLoading(false))
  } catch (err) {
    alert("Unable to process your request!")
    yield put(setTrendingNowLoading(false))
    yield put(setSearchUserLoading(false))
  }
}
function* setMapContentData(action: any) {
  try {
    const {
      country_id,
      region_id,
      city_id,
      province_id,
      spot_id,
      place_id,
      onlyVertical,
      initialPost,
    } = action.payload

    const res = yield call(axiosInstance.get, posts.GET_SPOT_PROFILE_VIDEOS, {
      params: {
        country_id: country_id,
        region_id: region_id,
        city_id: city_id,
        province_id: province_id,
        spot_id: spot_id,
        place_id: place_id,
      },
    })
    const { data = [] } = res || {}
    let check = false
    if (res.data.length > 0) {
      res.data.forEach((element) => {
        if (element.posts?.length > 0) {
          check = true
        }
      })

      if (check == true) {
        if (onlyVertical) {
          let posts = data[0].posts

          if (initialPost) {
            const objIndex = posts?.findIndex((obj) => obj.post_id == initialPost?.post_id)
            if (objIndex > -1) {
              posts?.splice(objIndex, 1)
            }
            posts.unshift(initialPost)
          }

          yield put(setMapPostContent(posts))
        }
      }

      yield put(setTrendingNowLoading(false))
    }

    yield put(setTrendingNowLoading(false))
  } catch (err) {
    console.log("errr>>>>", err)
    alert("Unable to process your request!")
    yield put(setTrendingNowLoading(false))
  }
}
function* getVideobyPostId(action: any) {
  try {
    const { post_id, onlyVertical, initialPost } = action.payload
    const res = yield call(axiosInstance.get, posts.GET_VIDEO_BY_POST_ID, {
      params: {
        post_id: post_id,
      },
    })
    const { data = [] } = res || {}
    let check = false
    if (data.length > 0) {
      const currentUser = yield select(UserSelector.currentUser)
      let posts = data
      NavigationService.push("ContentViewScreen", {
        fromTrending: true,
        profileData: currentUser,
        user_id: currentUser.user_id,
        posts,
        spotData: currentUser,
      })
      yield put(setTrendingNowLoading(false))
    }

    yield put(setTrendingNowContent(data))
    yield put(setTrendingNowLoading(false))
  } catch (err) {
    alert("Unable to process your request!")
    yield put(setTrendingNowLoading(false))
  }
}

function* optimizeVideoInBackend(action) {
  const { createdPosts, uploadFiles, localPosts, dispatch } = action.payload

  yield call(optimizeVideos, createdPosts, uploadFiles, localPosts, async (response) => {
    console.log("optimization response ", response)
    console.log("calling getUserAlbums")

    dispatch(getUserAlbums())
    dispatch(setCurrentlyUploading(false))
  })
}

function* loadMoreContent(action: any) {
  try {
    const { category_id, page } = action.payload

    const res = yield call(axiosInstance.get, posts.GET_TRENDING_NOW_CONTENT, {
      params: { category_id: category_id, page: page },
    })
    const { data = [] } = res || {}

    if (res.data.length > 0) {
      yield put(setTrendingNowPage(page))
      yield put(setMoreContent(res.data))
    } else {
      yield put(setEndReached(true))
    }
  } catch (err) {
    console.log("err ", err)
  }
}
function* getNearByLock() {
  try {
    const res = yield call(axiosInstance.get, LOCKS.GET_NEAR_BY_LOCK)
    const { data = {} } = res || {}
    yield put(setNearByLock(data.lock))
  } catch (err) {
    console.log("err ", err)
  }
}

function* getActivityAttraction(action: any) {
  try {
    const id = action.payload

    const res = yield call(axiosInstance.get, posts.GET_ACTIVITY_ATTRACTION, {
      params: { city_id: id },
    })
    const { data = [] } = res || {}

    yield put(setActivityAttractions(res.data))
  } catch (err) {
    console.log("err ", err)
  }
}
function* getActivityContent(action: any) {
  let place_id = action.payload
  try {
    const res = yield call(axiosInstance.get, SPOT_PROFILE.GET_ACTIVITIES, {
      params: { place_id: place_id },
    })
    const { data = {} } = res || {}
    yield put(setActivityContent(data.activities))
    yield put(setTrendingNowLoading(false))
  } catch (err) {
    console.log("err ", err)
  }
}

export function* PostSaga() {
  yield takeLatest(IPostTypes.CREATE_POST_PROGRESS, createPost)
  yield takeLatest(IPostTypes.UPDATE_POST_PROGRESS, updatePost)
  yield takeLatest(IPostTypes.DELETE_POST, deletePost)
  yield takeLatest(IPostTypes.GET_TRENDING_NOW_CONTENT, getTrendingNowContent)
  yield takeLatest(IPostTypes.GET_SOT_PROFILE_CONTENT, getSpotProfileContent)
  yield takeLatest(IPostTypes.GET_VIDEO_BY_POST_ID, getVideobyPostId)
  yield takeLatest(IPostTypes.OPTIMIZE_VIDEOS, optimizeVideoInBackend)
  yield takeLatest(IPostTypes.LOAD_MORE_CONTENT, loadMoreContent)
  yield takeLatest(IPostTypes.GET_NEAR_BY_LOCK, getNearByLock)
  yield takeLatest(IPostTypes.SET_MAP_POST_CONTENT, setMapContentData)
  yield takeLatest(IPostTypes.GET_ACTIVITY_ATTRACTIONS, getActivityAttraction)
  yield takeLatest(IPostTypes.GET_ACTIVITY_CONTENT, getActivityContent)
}
