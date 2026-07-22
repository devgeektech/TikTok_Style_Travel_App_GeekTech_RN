import { Actions, ICommunityTypes } from "./ICommunityTypes"

export function loadCommunity(): Actions {
  return {
    type: ICommunityTypes.COMMUNITIES_LOAD_PROGRESS,
  }
}

export function loadCommunitySuccess(payload): Actions {
  return {
    type: ICommunityTypes.COMMUNITIES_LOAD_SUCCESS,
    payload,
  }
}

export function loadCommunityFailed(): Actions {
  return {
    type: ICommunityTypes.COMMUNITIES_LOAD_FAILED,
  }
}
export function setCommunityPostLikeDisLike(payload): Actions {
  return {
    type: ICommunityTypes.SET_COMMUNITY_POST_LIKE_DISLIKE,
    payload,
  }
}
export function setRefreshLoading(payload): Actions {
  return {
    type: ICommunityTypes.SET_REFRESH_LOADING,
    payload,
  }
}
export function refreshCommunity(): Actions {
  return {
    type: ICommunityTypes.COMMUNITY_REFRESH,
  }
}
