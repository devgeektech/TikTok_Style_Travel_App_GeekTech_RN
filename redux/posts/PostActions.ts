import { Actions, IPostTypes } from "./IPostTypes"

export function createPostProgress(payload): Actions {
  return {
    type: IPostTypes.CREATE_POST_PROGRESS,
    payload,
  }
}

export function createPostSuccess(payload): Actions {
  return {
    type: IPostTypes.CREATE_POST_SUCCESS,
    payload,
  }
}

export function createPostFailed(): Actions {
  return {
    type: IPostTypes.CREATE_POST_FAILED,
  }
}

export function updatePostProgress(payload): Actions {
  return {
    type: IPostTypes.UPDATE_POST_PROGRESS,
    payload,
  }
}

export function updatePostSuccess(payload): Actions {
  return {
    type: IPostTypes.UPDATE_POST_SUCCESS,
    payload,
  }
}

export function updatePostFailed(): Actions {
  return {
    type: IPostTypes.UPDATE_POST_FAILED,
  }
}

export function setPostLoading(payload): Actions {
  return {
    type: IPostTypes.SET_POSTS_LOADING,
    payload,
  }
}

export function deleteSinglePost(payload): Actions {
  return {
    type: IPostTypes.DELETE_POST,
    payload,
  }
}
export function getTrendingNowContent(payload): Actions {
  return {
    type: IPostTypes.GET_TRENDING_NOW_CONTENT,
    payload,
  }
}
export function setTrendingNowContent(payload): Actions {
  return {
    type: IPostTypes.SET_TRENDING_NOW_CONTENT,
    payload,
  }
}
export function setTrendingNowLoading(payload): Actions {
  return {
    type: IPostTypes.SET_TRENDING_NOW_LOADING,
    payload,
  }
}
export function trendingNowPostLikeDislike(payload): Actions {
  return {
    type: IPostTypes.TRENDING_NOW_POST_LIKE_DISLIKE,
    payload,
  }
}
export function setSpotProfileContent(payload): Actions {
  return {
    type: IPostTypes.SET_SOT_PROFILE_CONTENT,
    payload,
  }
}
export function getSpotProfileContent(payload): Actions {
  return {
    type: IPostTypes.GET_SOT_PROFILE_CONTENT,
    payload,
  }
}

export function getVideobyPostId(payload): Actions {
  return {
    type: IPostTypes.GET_VIDEO_BY_POST_ID,
    payload,
  }
}
export function setWishlistPosts(payload): Actions {
  return {
    type: IPostTypes.SET_WISHLIST_POSTS,
    payload,
  }
}
export function optimiseCreatedVideos(payload): Actions {
  return {
    type: IPostTypes.OPTIMIZE_VIDEOS,
    payload,
  }
}
export function setTrendingNowPage(payload): Actions {
  return {
    type: IPostTypes.SET_TRENDING_NOW_PAGE,
    payload,
  }
}
export function loadMoreVideos(payload): Actions {
  return {
    type: IPostTypes.LOAD_MORE_CONTENT,
    payload,
  }
}
export function setMoreContent(payload): Actions {
  return {
    type: IPostTypes.SET_MORE_CONTENT,
    payload,
  }
}
export function setEndReached(payload): Actions {
  return {
    type: IPostTypes.SET_END_REACHED,
    payload,
  }
}
export function setNearByLock(payload): Actions {
  return {
    type: IPostTypes.SET_NEAR_BY_LOCK,
    payload,
  }
}
export function getNearByLock(): Actions {
  return {
    type: IPostTypes.GET_NEAR_BY_LOCK,
  }
}

export function setMapPostContent(payload): Actions {
  return {
    type: IPostTypes.SET_MAP_POST_CONTENT,
    payload,
  }
}

export function getActivityAttractions(payload): Actions {
  return {
    type: IPostTypes.GET_ACTIVITY_ATTRACTIONS,
    payload,
  }
}
export function getActivityContent(payload): Actions {
  return {
    type: IPostTypes.GET_ACTIVITY_CONTENT,
    payload,
  }
}

export function setActivityAttractions(payload): Actions {
  return {
    type: IPostTypes.SET_ACTIVITY_ATTRACTIONS,
    payload,
  }
}
export function setActivityContent(payload): Actions {
  return {
    type: IPostTypes.SET_ACTIVITY_CONTENT,
    payload,
  }
}
