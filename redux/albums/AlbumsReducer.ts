import { Actions, IAlbumTypes } from "./IAlbumsTypes"
interface IUserAlbums {
  progress: boolean
  success: boolean
  failed: boolean
  data: Array<any>
}

const userAlbums: IUserAlbums = {
  progress: false,
  success: false,
  failed: false,
  data: [],
}

const albumUploadProgressInitialState = {
  current: 0,
  total: 0,
  title: "",
}

const newAlbumInitialState = {
  title: "",
  days: "",
  thumbnail: "",
  posts: [],
}

const INITIAL_STATE = {
  userAlbums,
  currentPositionVideo: 0,
  searchedUserAlbums: [],
  currentAlbum: {},
  loading: false,
  albumUploadProgress: albumUploadProgressInitialState,
  newAlbum: newAlbumInitialState,
  currentlyUploading: false,
  buttonEnabled: false,
  refreshing: false,
}

export const AlbumsReducer = (state = INITIAL_STATE, actions: Actions) => {
  switch (actions.type) {
    case IAlbumTypes.GET_USER_ALBUMS_SUCESS:
      return {
        ...state,
        userAlbums: {
          progress: false,
          success: true,
          failed: false,
          data: actions.payload,
        },
      }
    case IAlbumTypes.GET_USER_ALBUMS_FAILED:
      return {
        ...state,
        userAlbums: {
          progress: false,
          success: false,
          failed: true,
          data: [],
        },
      }
    case IAlbumTypes.GET_USER_ALBUMS_START:
      return {
        ...state,
        userAlbums: {
          progress: true,
          success: false,
          failed: true,
          data: [],
        },
      }
    case IAlbumTypes.POST_LIKED_STATUS_SUCESS: {
      const _state = { ...state }

      const { data, postId, albumId, currentUser } = actions.payload
      const { liked } = data

      let totalAlbums = [..._state.searchedUserAlbums]
      const objIndex = totalAlbums?.findIndex((obj) => obj.album_id == albumId)
      const allPosts = totalAlbums[objIndex].posts
      const postIndex = allPosts?.findIndex((obj) => obj.post_id == postId)

      if (objIndex >= 0 && postIndex >= 0 && liked === true) {
        totalAlbums[objIndex].posts[postIndex].likes.push(data)
      } else if (liked === false) {
        const __ = totalAlbums[objIndex].posts[postIndex].likes.filter(
          (item) => item.user_id !== currentUser.user_id,
        )
        console.log("final likes ", __)
        totalAlbums[objIndex].posts[postIndex].likes = [...__]
      }
      _state.searchedUserAlbums = [...totalAlbums]

      return _state
    }
    case IAlbumTypes.SET_SEARCHED_USER_ALBUMS: {
      const _state = { ...state }
      const albums = actions.payload
      _state.searchedUserAlbums = albums
      return _state
    }
    case IAlbumTypes.UPDATE_ALBUM: {
      const _state = { ...state }
      const album = actions.payload
      const totalAlbums = _state.userAlbums.data
      const objIndex = totalAlbums?.findIndex((obj) => obj.album_id == album.album_id)
      _state.userAlbums.data[objIndex].album_name = album.album_name
      return _state
    }
    case IAlbumTypes.DELETE_ALBUM: {
      const _state = { ...state }
      const { album_id } = actions.payload
      const totalAlbums = _state.userAlbums.data
      let remainingAlbums = totalAlbums?.filter((obj) => obj.album_id !== album_id)
      _state.userAlbums.data = remainingAlbums
      return _state
    }
    case IAlbumTypes.SET_CURRENT_VIDEO_POSITION:
      const { position } = actions.payload

      return {
        ...state,
        currentPositionVideo: position,
      }

    case IAlbumTypes.INCREASE_CURRENT_VIDEO_POSITION:
      return {
        ...state,
        currentPositionVideo: state.currentPositionVideo + 1,
      }

    case IAlbumTypes.UPDATE_ALBUM_PROGRESS:
      const albumUploadProgress = actions.payload

      console.log("UPDATE_ALBUM_PROGRESS", albumUploadProgress)

      return {
        ...state,
        albumUploadProgress,
      }
    case IAlbumTypes.SET_CURRENT_ALBUM:
      const { albumId } = actions.payload

      const ownAlbums = state.userAlbums.data
      const searchedAlbums = state.searchedUserAlbums

      const albums = ownAlbums.concat(searchedAlbums)

      const [currentAlbum] = albums.length
        ? albums.filter((item) => item?.album_id === albumId)
        : []

      return {
        ...state,
        currentAlbum,
      }

    case IAlbumTypes.NEW_ALBUM_START:
      return {
        ...state,
        newAlbum: newAlbumInitialState,
      }
    case IAlbumTypes.CHANGE_TITLE_NEW_ALBUM:
      console.log(actions.payload)
      return {
        ...state,
        newAlbum: { ...state.newAlbum, title: actions.payload },
      }
    case IAlbumTypes.CHANGE_COMMENT_NEW_ALBUM:
      console.log(actions.payload)
      return {
        ...state,
        newAlbum: { ...state.newAlbum, description: actions.payload },
      }
    case IAlbumTypes.CHANGE_DAY_NEW_ALBUM:
      return {
        ...state,
        newAlbum: { ...state.newAlbum, days: actions.payload },
      }

    case IAlbumTypes.CHANGE_THUMBNAIL_NEW_ALBUM:
      return {
        ...state,
        newAlbum: { ...state.newAlbum, thumbnail: actions.payload },
      }

    case IAlbumTypes.ADD_POST_TO_NEW_ALBUM:
      return {
        ...state,
        newAlbum: { ...state.newAlbum, posts: actions.payload },
      }

    case IAlbumTypes.TOGGLE_CATEGORY_NEW_ALBUM:
      const categoryPosts = [...state.newAlbum.posts]
      const _selectedCat = categoryPosts[actions.payload.selectedVideoIndex]?.categories
      const indexFound = _selectedCat.indexOf(actions.payload.categoryId)

      if (indexFound > -1) {
        _selectedCat.splice(indexFound, 1)
      } else {
        _selectedCat.push(actions.payload.categoryId)
      }

      categoryPosts[actions.payload.selectedVideoIndex].categories = _selectedCat

      return {
        ...state,
        newAlbum: { ...state.newAlbum, posts: categoryPosts },
      }

    case IAlbumTypes.CHANGE_GOOGLE_INPUT_NEW_ALBUM:
      const {
        selectedVideoIndex,
        latitude,
        longitude,
        google_place_id,
        name = "",
        level = "",
      } = actions.payload
      console.log("actions.payload ", actions.payload)
      let googlePosts: any = [...state.newAlbum.posts]
      let selectedVideo = googlePosts[selectedVideoIndex]

      if (longitude != null && latitude != null && google_place_id !== null) {
        selectedVideo.latitude = latitude
        selectedVideo.longitude = longitude
        selectedVideo.google_place_id = google_place_id
        selectedVideo.level = level
      }
      selectedVideo = { ...selectedVideo, name }
      googlePosts[selectedVideoIndex] = selectedVideo
      return {
        ...state,
        newAlbum: { ...state.newAlbum, posts: googlePosts },
      }

    case IAlbumTypes.SET_POST_THUMBNAIL: {
      const { selectedVideoIndex, thumbnail_url } = actions.payload
      console.log("SET_POST_THUMBNAIL  ", actions.payload)
      let googlePosts: any = [...state.newAlbum.posts]
      let selectedVideo = googlePosts[selectedVideoIndex]

      if (thumbnail_url !== "") {
        selectedVideo.thumbnail_url = thumbnail_url
      }

      return {
        ...state,
        newAlbum: { ...state.newAlbum, posts: googlePosts },
      }
    }
    case IAlbumTypes.SET_RECOMMENDED_LOCATIONS: {
      const { selectedVideoIndex, recommendedLocations } = actions.payload
      console.log("SET_RECOMMENDED_LOCATIONS", actions.payload)
      let googlePosts: any = [...state.newAlbum.posts]
      let selectedVideo = googlePosts[selectedVideoIndex]
      selectedVideo.recommendedLocations = recommendedLocations || []

      return {
        ...state,
        newAlbum: { ...state.newAlbum, posts: googlePosts },
      }
    }
    case IAlbumTypes.SET_CURRENTLY_UPLOADING: {
      return {
        ...state,
        currentlyUploading: actions.payload,
      }
    }
    case IAlbumTypes.SET_ENABLE_BUTTON: {
      return {
        ...state,
        buttonEnabled: actions.payload,
      }
    }

    default:
      return state
  }
}
