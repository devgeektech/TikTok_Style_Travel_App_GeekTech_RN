export enum ICommunityTypes {
  COMMUNITIES_LOAD_PROGRESS = "[Community] COMMUNITIES_LOAD_PROGRESS",
  COMMUNITIES_LOAD_SUCCESS = "[Community] COMMUNITIES_LOAD_SUCCESS",
  COMMUNITIES_LOAD_FAILED = "[Community] COMMUNITIES_LOAD_FAILED",
  SET_COMMUNITY_POST_LIKE_DISLIKE = "[Community] SET_COMMUNITY_POST_LIKE_DISLIKE",
  SET_REFRESH_LOADING = "[Community] SET_REFRESH_LOADING",
  COMMUNITY_REFRESH = "[Community] COMMUNITY_REFRESH",
}

export interface communityProgress {
  type: ICommunityTypes.COMMUNITIES_LOAD_PROGRESS
}

export interface communitySuccess {
  type: ICommunityTypes.COMMUNITIES_LOAD_SUCCESS
  payload: Array<Object>
}
export interface setCommunityPostLikeDisLike {
  type: ICommunityTypes.SET_COMMUNITY_POST_LIKE_DISLIKE
  payload
}

export interface communityFailed {
  type: ICommunityTypes.COMMUNITIES_LOAD_FAILED
}
export interface COMMUNITY_REFRESH {
  type: ICommunityTypes.COMMUNITY_REFRESH
}

export interface SET_REFRESH_LOADING {
  type: ICommunityTypes.SET_REFRESH_LOADING
  payload
}

export type Actions =
  | communityProgress
  | communitySuccess
  | communityFailed
  | setCommunityPostLikeDisLike
  | COMMUNITY_REFRESH
  | SET_REFRESH_LOADING
