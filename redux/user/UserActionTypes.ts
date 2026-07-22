import { ChangeLanguage } from "@modules/Profile/setting/ChangeLanguage"
export enum UserActionTypes {
  DELETE_ACCOUNT_PROGRESS = "[USER] DELETE_ACCOUNT_PROGRESS",
  DELETE_ACCOUNT_SUCCESS = "[USER] DELETE_ACCOUNT_SUCCESS",
  DELETE_ACCOUNT_FAILED = "[USER] DELETE_ACCOUNT_FAILED",
  CHANNGE_PASSWORD_PROGRESS = "[USER] CHANNGE_PASSWORD_PROGRESS",
  CHANNGE_PASSWORD_SUCCESS = "[USER] CHANNGE_PASSWORD_SUCCESS",
  CHANNGE_PASSWORD_FAILED = "[USER] CHANNGE_PASSWORD_FAILED",
  CHANGE_PROFILE_PROGRESS = "[USER] CHANGE_PROFILE_PROGRESS",
  CHANGE_PROFILE_SUCCESS = "[USER] CHANGE_PROFILE_SUCCESS",
  CHANGE_PROFILE_FAILED = "[USER] CHANGE_PROFILE_FAILED",

  GET_PROFILE_PROGRESS = "[USER] GET_PROFILE_PROGRESS",
  GET_PROFILE_SUCCESS = "[USER] GET_PROFILE_SUCCESS",
  GET_PROFILE_FAILED = "[USER] GET_PROFILE_FAILED",

  UPLOAD_PROFILE_IMAGE_PROGRESS = "[USER] UPLOAD_PROFILE_IMAGE_PROGRESS",
  UPLOAD_PROFILE_IMAGE_SUCCESS = "[USER] UPLOAD_PROFILE_IMAGE_SUCCESS",
  UPLOAD_PROFILE_IMAGE_FAILED = "[USER] UPLOAD_PROFILE_IMAGE_FAILED",
  START_UPLOAD_PROFILE_IMAGE = "[USER] START_UPLOAD_PROFILE_IMAGE",
  SET_PROFILE_IMAGE_PROGRESS = "[USER] SET_PROFILE_IMAGE_PROGRESS",

  SET_USER_PROFILE_SUCCESS = "[USER] SET_USER_PROFILE_SUCCESS",

  FOLLOW_UN_FOLLOW_USER = "[USER] FOLLOW_UN_FOLLOW_USER",

  SET_USER_FOLLOWE_UNFOLLOW = "[USER] SET_USER_FOLLOW_UN_FOLLOW",

  UPDATE_BIO_TITLE_START = "[USER] UPDATE_BIO_TITLE_START",
  UPDATE_BIO_TITLE_SUCCESS = "[USER] UPDATE_BIO_TITLE_SUCCESS",
  UPDATE_BIO_TITLE_FAILED = "[USER] UPDATE_BIO_TITLE_FAILED",
  SET_UPDATE_BIO_TITLE_SUCCESS = "[USER] SET_UPDATE_BIO_TITLE_SUCCESS",

  DELETE_ALBUM_START = "[USER] DELETE_ALBUM_START",
  DELETE_ALBUM_SUCCESS = "[USER] DELETE_ALBUM_SUCCESS",
  DELETE_ALBUM_FAILED = "[USER] DELETE_ALBUM_FAILED",
  SET_DELETE_ALBUM_SUCCESS = "[USER] SET_DELETE_ALBUM_SUCCESS",

  REPORT_PROBLEM = "[USER]REPORT_PROBLEM",
  REPORT_PROBLEM_START = "[USER]REPORT_PROBLEM_START",
  REPORT_PROBLEM_FAILED = "[USER]REPORT_PROBLEM_FAILED",
  REPORT_PROBLEM_SUCCESS = "[USER] REPORT_PROBLEM_SUCCESS",
  REPORT_PROBLEM_END = "[USER] REPORT_PROBLEM_END",

  SAVE_FCM_TOKEN = "[USER] SAVE_FCM_TOKEN",
  UPDATE_NOTIFICATIONS_SETTINGS = "[USER] UPDATE_NOTIFICATIONS_SETTINGS",
  SET_NOTIFICATIONS_SETTINGS = "[USER] SET_NOTIFICATIONS_SETTINGS",

  SEARCH_USER = "[USER] SEARCH_USER",
  SET_SEARCH_USER_LOADING = "[USER] SET_SEARCH_USER_LOADING",
  SET_SEARCH_USER_DATA = "[USER] SET_SEARCH_USER_DATA",
  SET_SEARCH_USER_FOLLOWERS = "[USER] SET_SEARCH_USER_FOLLOWERS",
  SET_SEARCH_USER_FOLLOWINGS = "[USER] SET_SEARCH_USER_FOLLOWINGS",

  SET_MY_FOLLOWINGS = "[USER] SET_MY_FOLLOWINGS",
  SET_MY_FOLLOWERS = "[USER] SET_MY_FOLLOWERS",
  SET_LOADING = "[USER] SET_LOADING",
  SET_PROBLEM_REPORTED = "[USER] SET_PROBLEM_REPORTED",
  SET_PERSONAL_DATA_UPDATED = "[USER] SET_PERSONAL_DATA_UPDATED",
  SET_PROFILE_IMAGE = "[USER] SET_PROFILE_IMAGE",
  SET_BIO = "[USER] SET_BIO",

  SEARCH_DESTINATION_TRAVELLERS = "[USER] SEARCH_DESTINATION_TRAVELLERS",
  SET_SEARCH_DESTINATION_TRAVELLERS = "[USER] SET_SEARCH_DESTINATION_TRAVELLERS",
  RESET_SEARCH_DESTINATION_TRAVELLERS = "[USER] RESET_SEARCH_DESTINATION_TRAVELLERS",
  UPDATE_REAL_NAME = "[USER] UPDATE_REAL_NAME",
  GET_COMMUNITY_USER_REEL = "[USER] GET_COMMUNITY_USER_REEL",
  SET_COMMUNITY_USER_REEL = "[USER] SET_COMMUNITY_USER_REEL",
  GET_MY_LIKES = "[USER] GET_MY_LIKES",
  SET_MY_LIKES = "[USER] SET_MY_LIKES",

  CHANGE_LANGUAGE = "CHANGE_LANGUAGE",
  GET_LANGUAGE = "GET_LANGUAGE",
  GET_GO_LINK = "GET_GO_LINK",
  SET_GO_LINK = "SET_GO_LINK"
}

export interface DeleteProgress {
  type: UserActionTypes.DELETE_ACCOUNT_PROGRESS
}

export interface DeleteSuccess {
  type: UserActionTypes.DELETE_ACCOUNT_SUCCESS
}

export interface DeleteFailed {
  type: UserActionTypes.DELETE_ACCOUNT_FAILED
}

export interface ChangePasswordProgress {
  type: UserActionTypes.CHANNGE_PASSWORD_PROGRESS
  payload
}

export interface ChangePasswordSuccess {
  type: UserActionTypes.CHANNGE_PASSWORD_SUCCESS
}

export interface ChangePasswordFailed {
  type: UserActionTypes.CHANNGE_PASSWORD_FAILED
}

export interface ChangeProfileProgress {
  type: UserActionTypes.CHANGE_PROFILE_PROGRESS
  payload
}

export interface ChangeProfileSuccess {
  type: UserActionTypes.CHANGE_PROFILE_SUCCESS
  payload
}

export interface ChangeProfileFailed {
  type: UserActionTypes.CHANGE_PROFILE_FAILED
}

export interface GetProfileProgress {
  type: UserActionTypes.GET_PROFILE_PROGRESS
}

export interface GetProfileSuccess {
  type: UserActionTypes.GET_PROFILE_SUCCESS
  payload
}

export interface GetProfileFailed {
  type: UserActionTypes.GET_PROFILE_FAILED
}
export interface uploadProfileImageProgress {
  type: UserActionTypes.UPLOAD_PROFILE_IMAGE_PROGRESS
  payload
}

export interface uploadProfileImageSuccess {
  type: UserActionTypes.UPLOAD_PROFILE_IMAGE_SUCCESS
}

export interface uploadProfileImageFailed {
  type: UserActionTypes.UPLOAD_PROFILE_IMAGE_FAILED
}

export interface startUploadProfileImage {
  type: UserActionTypes.START_UPLOAD_PROFILE_IMAGE
}

export interface setUserProfileSuccess {
  type: UserActionTypes.SET_USER_PROFILE_SUCCESS
  payload
}

export interface setProfileImageProgress {
  type: UserActionTypes.SET_PROFILE_IMAGE_PROGRESS
  payload
}
export interface setUserFollowUnfollow {
  type: UserActionTypes.SET_USER_FOLLOWE_UNFOLLOW
  payload
}

export interface startUpdateBioAndTitles {
  type: UserActionTypes.UPDATE_BIO_TITLE_START
  payload
}
export interface updateBioTitleSuccess {
  type: UserActionTypes.UPDATE_BIO_TITLE_SUCCESS
}
export interface updateBioTitleFailed {
  type: UserActionTypes.UPDATE_BIO_TITLE_FAILED
}
export interface setUpdateBioAndTitleSuccess {
  type: UserActionTypes.SET_UPDATE_BIO_TITLE_SUCCESS
  payload
}

export interface deleteAlbumStart {
  type: UserActionTypes.DELETE_ALBUM_START
  payload
}
export interface deleteAlbumSuccess {
  type: UserActionTypes.DELETE_ALBUM_SUCCESS
}
export interface deleteAlbumFail {
  type: UserActionTypes.DELETE_ALBUM_FAILED
}
export interface setDeleteAlbumSuccess {
  type: UserActionTypes.SET_DELETE_ALBUM_SUCCESS
  payload
}
export interface reportProblem {
  type: UserActionTypes.REPORT_PROBLEM
  payload
}
export interface reportProblemStart {
  type: UserActionTypes.REPORT_PROBLEM_START
}
export interface reportProblemSuccess {
  type: UserActionTypes.REPORT_PROBLEM_SUCCESS
}
export interface reportProblemFailure {
  type: UserActionTypes.REPORT_PROBLEM_FAILED
}
export interface reportProblemEnd {
  type: UserActionTypes.REPORT_PROBLEM_END
}

export interface saveFcmToken {
  type: UserActionTypes.SAVE_FCM_TOKEN
}
export interface updateNotificationsSettings {
  type: UserActionTypes.UPDATE_NOTIFICATIONS_SETTINGS
  payload
}
export interface setNotificationsSettings {
  type: UserActionTypes.SET_NOTIFICATIONS_SETTINGS
  payload
}

export interface searchUser {
  type: UserActionTypes.SEARCH_USER
  payload
}
export interface setSearchUserLoading {
  type: UserActionTypes.SET_SEARCH_USER_LOADING
  payload
}
export interface setSearchUserData {
  type: UserActionTypes.SET_SEARCH_USER_DATA
  payload
}
export interface setMyFollowings {
  type: UserActionTypes.SET_MY_FOLLOWINGS
  payload
}
export interface setMyFollowers {
  type: UserActionTypes.SET_MY_FOLLOWERS
  payload
}
export interface setSearchUserFollowers {
  type: UserActionTypes.SET_SEARCH_USER_FOLLOWERS
  payload
}
export interface setSearchUserFollowings {
  type: UserActionTypes.SET_SEARCH_USER_FOLLOWINGS
  payload
}
export interface setLoading {
  type: UserActionTypes.SET_LOADING
  payload
}
export interface followUnFollowUser {
  type: UserActionTypes.FOLLOW_UN_FOLLOW_USER
  payload
}
export interface setProblemReported {
  type: UserActionTypes.SET_PROBLEM_REPORTED
  payload
}
export interface setPersonalDataUpdated {
  type: UserActionTypes.SET_PERSONAL_DATA_UPDATED
  payload
}
export interface setProfileImage {
  type: UserActionTypes.SET_PROFILE_IMAGE
  payload
}
export interface setBio {
  type: UserActionTypes.SET_BIO
  payload
}

export interface searchDestinationTravellers {
  type: UserActionTypes.SEARCH_DESTINATION_TRAVELLERS
  payload
}

export interface setSearchDestinationTravellers {
  type: UserActionTypes.SET_SEARCH_DESTINATION_TRAVELLERS
  payload
}

export interface resetSearchDestinationTravellers {
  type: UserActionTypes.RESET_SEARCH_DESTINATION_TRAVELLERS
}
export interface updateRealName {
  type: UserActionTypes.UPDATE_REAL_NAME
  payload
}
export interface getCommunityUserReel {
  type: UserActionTypes.GET_COMMUNITY_USER_REEL
  payload
}
export interface setCommunityUserReel {
  type: UserActionTypes.SET_COMMUNITY_USER_REEL
  payload
}

export interface getMyLikes {
  type: UserActionTypes.GET_MY_LIKES
}
export interface setMyLikes {
  type: UserActionTypes.SET_MY_LIKES
  payload
}

export interface ChangeLanguage {
  type: UserActionTypes.CHANGE_LANGUAGE
  payload
}

export interface GetLanguage {
  type: UserActionTypes.GET_LANGUAGE
  payload
}

export type Actions =
  | DeleteSuccess
  | DeleteFailed
  | DeleteProgress
  | ChangePasswordProgress
  | ChangePasswordSuccess
  | ChangePasswordFailed
  | ChangeProfileProgress
  | ChangeProfileSuccess
  | ChangeProfileFailed
  | GetProfileFailed
  | GetProfileProgress
  | GetProfileSuccess
  | uploadProfileImageFailed
  | uploadProfileImageSuccess
  | uploadProfileImageProgress
  | startUploadProfileImage
  | setUserProfileSuccess
  | setProfileImageProgress
  | setUserFollowUnfollow
  | startUpdateBioAndTitles
  | updateBioTitleSuccess
  | updateBioTitleFailed
  | setUpdateBioAndTitleSuccess
  | deleteAlbumSuccess
  | deleteAlbumStart
  | deleteAlbumFail
  | setDeleteAlbumSuccess
  | reportProblem
  | reportProblemStart
  | reportProblemSuccess
  | reportProblemFailure
  | reportProblemEnd
  | saveFcmToken
  | setNotificationsSettings
  | updateNotificationsSettings
  | searchUser
  | setSearchUserLoading
  | setSearchUserData
  | setMyFollowings
  | setMyFollowers
  | setSearchUserFollowers
  | setSearchUserFollowings
  | setLoading
  | followUnFollowUser
  | setProblemReported
  | setPersonalDataUpdated
  | setProfileImage
  | setBio
  | searchDestinationTravellers
  | setSearchDestinationTravellers
  | resetSearchDestinationTravellers
  | updateRealName
  | getCommunityUserReel
  | setCommunityUserReel
  | getMyLikes
  | setMyLikes
  | GetLanguage
  | ChangeLanguage
