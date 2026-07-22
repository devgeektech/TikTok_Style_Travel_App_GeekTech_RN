import { UserActionTypes, Actions } from "./UserActionTypes"

export function deleteAccontProgress(): Actions {
  return {
    type: UserActionTypes.DELETE_ACCOUNT_PROGRESS,
  }
}

export function deletetAccountSuccess(): Actions {
  return {
    type: UserActionTypes.DELETE_ACCOUNT_SUCCESS,
  }
}

export function deleteAccountFailed(): Actions {
  return {
    type: UserActionTypes.DELETE_ACCOUNT_FAILED,
  }
}

export function changePassowrdProgress(payload): Actions {
  return {
    type: UserActionTypes.CHANNGE_PASSWORD_PROGRESS,
    payload,
  }
}

export function changePasswordSuccess(): Actions {
  return {
    type: UserActionTypes.CHANNGE_PASSWORD_SUCCESS,
  }
}

export function changePasswordFailed(): Actions {
  return {
    type: UserActionTypes.CHANNGE_PASSWORD_FAILED,
  }
}

export function changeProfile(payload): Actions {
  return {
    type: UserActionTypes.CHANGE_PROFILE_PROGRESS,
    payload,
  }
}

export function changeProfileSuccess(payload): Actions {
  return {
    type: UserActionTypes.CHANGE_PROFILE_SUCCESS,
    payload,
  }
}

export function changeProfileFailed(): Actions {
  return {
    type: UserActionTypes.CHANGE_PROFILE_FAILED,
  }
}

export function getProfileProgress(): Actions {
  return {
    type: UserActionTypes.GET_PROFILE_PROGRESS,
  }
}

export function getProfileSuccess(payload): Actions {
  return {
    type: UserActionTypes.GET_PROFILE_SUCCESS,
    payload,
  }
}

export function getProfileFailed(): Actions {
  return {
    type: UserActionTypes.GET_PROFILE_FAILED,
  }
}
export function uploadProfileImageProgress(payload): Actions {
  return {
    type: UserActionTypes.UPLOAD_PROFILE_IMAGE_PROGRESS,
    payload,
  }
}

export function uploadProfileImageSuccess(): Actions {
  return {
    type: UserActionTypes.UPLOAD_PROFILE_IMAGE_SUCCESS,
  }
}

export function uploadProfileImageFailed(): Actions {
  return {
    type: UserActionTypes.UPLOAD_PROFILE_IMAGE_FAILED,
  }
}
export function startUploadProfileImageProgress(): Actions {
  return {
    type: UserActionTypes.START_UPLOAD_PROFILE_IMAGE,
  }
}

export function setUserProfileSuccess(payload): Actions {
  return {
    type: UserActionTypes.SET_USER_PROFILE_SUCCESS,
    payload,
  }
}

export function setProfileImageProgress(payload): Actions {
  return {
    type: UserActionTypes.SET_PROFILE_IMAGE_PROGRESS,
    payload,
  }
}
export function setOtherUserFollower(payload): Actions {
  return {
    type: UserActionTypes.SET_USER_FOLLOWE_UNFOLLOW,
    payload,
  }
}

export function updateBioAndTitlesStart(payload): Actions {
  return {
    type: UserActionTypes.UPDATE_BIO_TITLE_START,
    payload,
  }
}
export function updateBioAndTitlesSuccess(): Actions {
  return {
    type: UserActionTypes.UPDATE_BIO_TITLE_SUCCESS,
  }
}
export function updateBioAndTitlesFailed(): Actions {
  return {
    type: UserActionTypes.UPDATE_BIO_TITLE_FAILED,
  }
}
export function setUpdateBioAndTitleSuccess(payload): Actions {
  return {
    type: UserActionTypes.SET_UPDATE_BIO_TITLE_SUCCESS,
    payload,
  }
}

export function deleteAlbumStart(payload): Actions {
  return {
    type: UserActionTypes.DELETE_ALBUM_START,
    payload,
  }
}
export function deleteAlbumFailed(): Actions {
  return {
    type: UserActionTypes.DELETE_ALBUM_FAILED,
  }
}
export function deleteAlbumSuccess(): Actions {
  return {
    type: UserActionTypes.DELETE_ALBUM_SUCCESS,
  }
}
export function setDeleteAlbumSuccess(payload): Actions {
  return {
    type: UserActionTypes.SET_DELETE_ALBUM_SUCCESS,
    payload,
  }
}

export function reportProblem(payload: any): Actions {
  return {
    type: UserActionTypes.REPORT_PROBLEM,
    payload,
  }
}
export function reportProblemStart(): Actions {
  return {
    type: UserActionTypes.REPORT_PROBLEM_START,
  }
}
export function reportProblemSuccess(): Actions {
  return {
    type: UserActionTypes.REPORT_PROBLEM_SUCCESS,
  }
}
export function reportProblemFailed(): Actions {
  return {
    type: UserActionTypes.REPORT_PROBLEM_FAILED,
  }
}

export function saveFcmToken(): Actions {
  return {
    type: UserActionTypes.SAVE_FCM_TOKEN,
  }
}
export function setNotificationsSettings(payload: any): Actions {
  return {
    type: UserActionTypes.SET_NOTIFICATIONS_SETTINGS,
    payload,
  }
}
export function updateNotificationsSettings(payload: any): Actions {
  return {
    type: UserActionTypes.UPDATE_NOTIFICATIONS_SETTINGS,
    payload,
  }
}

export function searchUser(payload: any): Actions {
  return {
    type: UserActionTypes.SEARCH_USER,
    payload,
  }
}

export function setSearchUserLoading(payload: any): Actions {
  return {
    type: UserActionTypes.SET_SEARCH_USER_LOADING,
    payload,
  }
}
export function setSearchedUser(payload: any): Actions {
  return {
    type: UserActionTypes.SET_SEARCH_USER_DATA,
    payload,
  }
}
export function setMyFollowings(payload: any): Actions {
  return {
    type: UserActionTypes.SET_MY_FOLLOWINGS,
    payload,
  }
}
export function setMyFollowers(payload: any): Actions {
  return {
    type: UserActionTypes.SET_MY_FOLLOWERS,
    payload,
  }
}
export function setSearchUserFollowers(payload: any): Actions {
  return {
    type: UserActionTypes.SET_SEARCH_USER_FOLLOWERS,
    payload,
  }
}
export function setSearchUserFollowings(payload: any): Actions {
  return {
    type: UserActionTypes.SET_SEARCH_USER_FOLLOWINGS,
    payload,
  }
}
export function setLoading(payload: any): Actions {
  return {
    type: UserActionTypes.SET_LOADING,
    payload,
  }
}

export function followUnFollowUser(payload: any): Actions {
  return {
    type: UserActionTypes.FOLLOW_UN_FOLLOW_USER,
    payload,
  }
}

export function setProblemReported(payload: any): Actions {
  return {
    type: UserActionTypes.SET_PROBLEM_REPORTED,
    payload,
  }
}
export function setPersonalDataUpdated(payload: any): Actions {
  return {
    type: UserActionTypes.SET_PERSONAL_DATA_UPDATED,
    payload,
  }
}
export function updateThumbnail(payload: any): Actions {
  return {
    type: UserActionTypes.SET_PROFILE_IMAGE,
    payload,
  }
}
export function updateBio(payload: any): Actions {
  return {
    type: UserActionTypes.SET_BIO,
    payload,
  }
}

export function searchDestinationTravellers(payload: any): Actions {
  return {
    type: UserActionTypes.SEARCH_DESTINATION_TRAVELLERS,
    payload,
  }
}

export function setSearchDestinatioTravellers(payload: any): Actions {
  return {
    type: UserActionTypes.SET_SEARCH_DESTINATION_TRAVELLERS,
    payload,
  }
}

export function resetSearchDestiationTravellers(): Actions {
  return {
    type: UserActionTypes.RESET_SEARCH_DESTINATION_TRAVELLERS,
  }
}
export function setRealName(payload: any): Actions {
  return {
    type: UserActionTypes.UPDATE_REAL_NAME,
    payload,
  }
}
export function getCommunityUserReel(payload: any): Actions {
  return {
    type: UserActionTypes.GET_COMMUNITY_USER_REEL,
    payload,
  }
}
export function setCommunityUserReel(payload: any): Actions {
  return {
    type: UserActionTypes.SET_COMMUNITY_USER_REEL,
    payload,
  }
}

export function getMyLikes(): Actions {
  return {
    type: UserActionTypes.GET_MY_LIKES,
  }
}

export function setMyLikes(payload: any): Actions {
  return {
    type: UserActionTypes.SET_MY_LIKES,
    payload,
  }
}

export function changeLanguageState(payload: any): Actions {
  return {
    type: UserActionTypes.CHANGE_LANGUAGE,
    payload,
  }
}


export const getGoLink = (payload: any): any => ({
  type: UserActionTypes.GET_GO_LINK,
  payload,
})

export const setGoLink = (payload: any): any => ({
  type: UserActionTypes.SET_GO_LINK,
  payload,
})

