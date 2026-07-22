import { ICommunityTypes, Actions } from "./ICommunityTypes"

const INITIAL_STATE: CommunityState = {
  communityList: [],
  loading: false,
  refreshLoading: false,
}

export const CommunityReducer = (state = INITIAL_STATE, actions: Actions) => {
  switch (actions.type) {
    case ICommunityTypes.COMMUNITIES_LOAD_PROGRESS:
      return {
        ...state,
        loading: true,
      }

    case ICommunityTypes.COMMUNITIES_LOAD_SUCCESS:
      return {
        ...state,
        loading: false,
        communityList: [...actions.payload],
      }

    case ICommunityTypes.COMMUNITIES_LOAD_FAILED:
      return {
        ...state,
        loading: false,
      }
    case ICommunityTypes.SET_COMMUNITY_POST_LIKE_DISLIKE:
      const { data, postId, currentUser } = actions.payload
      const { liked } = data
      let _state = state
      let totalList = [...state.communityList]
      console.log("totalList ", totalList)
      console.log("currentUser  ", currentUser)
      let objIndex = -1
      totalList.forEach((obj, index) => {
        if (obj?.posts.filter((p) => p?.post_id === postId).length > 0) {
          objIndex = index
        }
      })
      console.log("com index ", objIndex)
      const allPosts = totalList[objIndex]?.posts
      const postIndex = allPosts?.findIndex((obj) => obj.post_id == postId)
      console.log("postIndex ", postIndex)

      // if (
      //   objIndex >= 0 &&
      //   postIndex >= 0 &&
      //   liked === true &&
      //   totalList[objIndex].posts[postIndex].likes
      // ) {
      //   totalList[objIndex].posts[postIndex].likes?.push(data)
      // } else if (liked === false) {
      //   const __ = totalList[objIndex].posts[postIndex].likes.filter(
      //     (item) => item.user_id !== currentUser.user_id,
      //   )

      //   totalList[objIndex].posts[postIndex].likes = [...__]
      // }
      _state.communityList = [...totalList]
      // console.log("_state ", _state)
      return _state
    case ICommunityTypes.SET_REFRESH_LOADING:
      return {
        ...state,
        refreshLoading: actions.payload,
      }
    default:
      return state
  }
}
