import { Actions, IPostTypes } from "./IPostTypes"

interface ICreatePost {
  progress: boolean
  success: boolean
  failed: boolean
  data: object
}

const createPost: ICreatePost = {
  progress: false,
  success: false,
  failed: false,
  data: {},
}

const updatePost: ICreatePost = {
  progress: false,
  success: false,
  failed: false,
  data: {},
}

const INITIAL_STATE = {
  createPost,
  updatePost,
  trendingNowContent: [],
  loading: false,
  wishlistPosts: [],
  page: 1,
  endReached: false,
  nearByLock: false,
  mapPostContent: [],
  attractionsData: {},
  activities: [],
}

export const PostReducer = (state = INITIAL_STATE, actions: Actions) => {
  switch (actions.type) {
    case IPostTypes.CREATE_POST_PROGRESS:
      return {
        ...state,
        createPost: {
          progress: true,
          success: false,
          failed: false,
          data: {},
        },
      }

    case IPostTypes.CREATE_POST_SUCCESS:
      return {
        ...state,
        createPost: {
          progress: false,
          success: true,
          failed: false,
          data: actions.payload,
        },
      }

    case IPostTypes.CREATE_POST_FAILED:
      return {
        ...state,
        createPost: {
          progress: false,
          success: false,
          failed: true,
          data: {},
        },
      }

    case IPostTypes.UPDATE_POST_PROGRESS:
      return {
        ...state,
        updatePost: {
          progress: true,
          success: false,
          failed: false,
          data: {},
        },
      }

    case IPostTypes.UPDATE_POST_SUCCESS:
      return {
        ...state,
        updatePost: {
          progress: false,
          success: true,
          failed: false,
          data: actions.payload,
        },
      }

    case IPostTypes.UPDATE_POST_FAILED:
      return {
        ...state,
        updatePost: {
          progress: false,
          success: false,
          failed: true,
          data: {},
        },
      }
    case IPostTypes.GET_TRENDING_NOW_CONTENT:
      return {
        ...state,
        loading: true,
      }
    case IPostTypes.SET_TRENDING_NOW_CONTENT:
      return {
        ...state,
        loading: false,
        trendingNowContent: actions.payload,
      }
    case IPostTypes.SET_TRENDING_NOW_LOADING:
      return {
        ...state,
        loading: actions.payload,
      }
    case IPostTypes.TRENDING_NOW_POST_LIKE_DISLIKE: {
      const { data, postId, currentUser } = actions.payload
      const { liked } = data
      let _state = state
      let totalList = [...state.trendingNowContent]
      console.log("totalList ", totalList)
      console.log("currentUser  ", currentUser)
      let objIndex = -1
      totalList.forEach((obj, index) => {
        if (obj?.posts?.filter((p) => p?.post_id === postId).length > 0) {
          objIndex = index
        }
      })
      console.log("com index ", objIndex)
      const allPosts = totalList[objIndex]?.posts
      const postIndex = allPosts?.findIndex((obj) => obj.post_id == postId)
      console.log("postIndex ", postIndex)

      if (objIndex >= 0 && postIndex >= 0 && liked === true) {
        totalList[objIndex]?.posts[postIndex]?.likes.push(data)
      } else if (liked === false && totalList[objIndex]) {
        const __ = totalList[objIndex]?.posts[postIndex]?.likes.filter(
          (item) => item.user_id !== currentUser.user_id,
        )

        totalList[objIndex].posts[postIndex].likes = [...__]
      }
      _state.trendingNowContent = [...totalList]

      return _state
    }
    case IPostTypes.SET_POSTS_LOADING:
      let _state = { ...state }
      _state.updatePost.progress = actions.payload
      return _state
    case IPostTypes.GET_SOT_PROFILE_CONTENT:
      return {
        ...state,
        loading: true,
      }
    case IPostTypes.GET_VIDEO_BY_POST_ID:
      return {
        ...state,
        loading: true,
      }
    case IPostTypes.SET_SOT_PROFILE_CONTENT:
      return {
        ...state,
        loading: false,
        spotProfileContent: actions.payload,
      }
    case IPostTypes.SET_TRENDING_NOW_PAGE:
      return {
        ...state,
        page: actions.payload,
      }
    case IPostTypes.SET_END_REACHED:
      return {
        ...state,
        endReached: actions.payload,
      }
    case IPostTypes.SET_MORE_CONTENT:
      return {
        ...state,
        trendingNowContent: [...state.trendingNowContent, ...actions.payload],
      }
    case IPostTypes.SET_NEAR_BY_LOCK:
      return {
        ...state,
        nearByLock: actions.payload,
      }

    case IPostTypes.SET_MAP_POST_CONTENT:
      return {
        ...state,
        loading: false,
        mapPostContent: actions.payload,
      }
    case IPostTypes.SET_ACTIVITY_ATTRACTIONS:
      return {
        ...state,
        loading: false,
        attractionsData: actions.payload,
      }
    case IPostTypes.GET_ACTIVITY_ATTRACTIONS:
      return {
        ...state,
        loading: true,
      }
    case IPostTypes.GET_ACTIVITY_CONTENT:
      return {
        ...state,
        loading: true,
      }
    case IPostTypes.SET_ACTIVITY_CONTENT:
      return {
        ...state,
        activities: actions.payload,
        loading: false,
      }

    default:
      return state
  }
}
