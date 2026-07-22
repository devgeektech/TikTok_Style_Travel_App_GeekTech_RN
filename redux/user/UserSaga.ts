import { UserActionTypes } from "./UserActionTypes"
import {
  deletetAccountSuccess,
  deleteAccountFailed,
  changePasswordFailed,
  changePasswordSuccess,
  changeProfileFailed,
  changeProfileSuccess,
  getProfileFailed,
  getProfileSuccess,
  uploadProfileImageFailed,
  uploadProfileImageSuccess,
  startUploadProfileImageProgress,
  setUserProfileSuccess,
  updateBioAndTitlesFailed,
  updateBioAndTitlesSuccess,
  reportProblemStart,
  reportProblemSuccess,
  reportProblemFailed,
  setNotificationsSettings,
  setSearchUserLoading,
  setSearchedUser,
  setMyFollowings,
  setMyFollowers,
  setSearchUserFollowers,
  setSearchUserFollowings,
  setLoading,
  deleteAlbumFailed,
  deleteAlbumSuccess,
  updateThumbnail,
  getProfileProgress,
  setSearchDestinatioTravellers,
  resetSearchDestiationTravellers,
  setCommunityUserReel,
  setMyLikes,
  setGoLink,
} from "./UserActions"
import NavigationService from "@navigation/NavigationService"
import { setNotificationsLoading } from "@redux/notifications/NotificationActions"
import { USER, TRIPS, reports, notifications, posts } from "@api/Endpoint"
import { axiosInstance, axiosInstance1 } from "@api/axios"
import StorageHelper from "@helpers/StorageHelper"
import { updateUserProfileImage } from "@redux/auth/AuthActions"
import { call, put, takeEvery, takeLatest, select } from "redux-saga/effects"
import { deleteAlbumFromStore, setSearchedUserAlbums } from "@redux/albums/AlbumsActions"
import { logoutUser, logoutUserInit } from "@redux/auth/AuthActions"
import { Linking, Platform } from "react-native"
import { UserSelector } from "@redux/user/UserSelector"
import { enviornment } from "@helpers/config"
import axios from "axios"
import moment from "moment"

function* deleteAccount() {
  try {
    const res = yield call(axiosInstance.delete, USER.DELETE_USER)

    if (res?.data) {
      yield put(deletetAccountSuccess())
      yield put(logoutUser())
      yield put(logoutUserInit())
      NavigationService.navigateAndResetWithParams("AuthScreen", { isLogOut: true })
    } else {
      alert("Unable to process your request!")
      yield put(deleteAccountFailed())
    }
  } catch (err) {
    alert("Unable to process your request!")

    yield put(deleteAccountFailed())
  }
}

//Update/change user password
function* updatePassword(actions: any) {
  try {
    const payload = {
      currentPassword: actions.payload.currentPass,
      newPassword: actions.payload.newConfirmPass,
    }

    const res = yield call(axiosInstance.put, USER.UPDATE_PASSWORD, payload)

    if (res?.data) {
      alert("Password has been changed")

      yield put(changePasswordSuccess())
    } else {
      alert("Unable to process your request!")
      yield put(changePasswordFailed())
    }
  } catch (err) {
    alert("Unable to process your request!")
    yield put(changePasswordFailed())
  }
}
function* updateProfile(actions: any) {
  try {
    const payload = {
      birthday: actions.payload.birthday,
      airport: actions.payload.airport,
      airport_id: actions.payload.airport_id,
    }

    const res = yield call(axiosInstance.put, USER.UPDATE_PROFILE, payload)

    if (res?.data) {
      const data = {
        birthdate: actions.payload.birthday,
        airport: actions.payload.airport,
      }
      const localUser = yield StorageHelper.getItem(StorageHelper.StorageKeys.UserInfo)
      const parsedUser = JSON.parse(localUser)
      parsedUser.birthdate = data.birthdate
      parsedUser.airport = data.airport
      yield call(
        StorageHelper.saveItem,
        StorageHelper.StorageKeys.UserInfo,
        JSON.stringify(parsedUser),
      )
      yield put(changeProfileSuccess(data))
      yield put(setUserProfileSuccess(false))
    } else {
      alert("Unable to process your request!")
      yield put(changeProfileFailed())
    }
  } catch (err) {
    alert("Unable to process your request!")
    yield put(changeProfileFailed())
  }
}

function* getProfile() {
  try {
    const res = yield call(axiosInstance.get, USER.GET_PROFILE)

    if (res?.data) {
      yield put(getProfileSuccess({ data: res.data }))
    } else {
      yield put(getProfileFailed())
    }
  } catch (err) {
    console.log("ERROR: ", err)

    alert("Unable to process your request!")
    yield put(getProfileFailed())
  }
}
function* updateProfileImage(actions: any) {
  const { payload } = actions
  try {
    yield put(startUploadProfileImageProgress())

    const res = yield call(axiosInstance.post, USER.UPLOAD_PROFILE_IMAGE, payload)
    if (res?.data) {
      const localUser = yield StorageHelper.getItem(StorageHelper.StorageKeys.UserInfo)
      const parsedUser = JSON.parse(localUser)
      parsedUser.thumbnail = res.data.image
      yield put(updateUserProfileImage(res.data.image))
      yield put(updateThumbnail(res.data.image))
      yield call(
        StorageHelper.saveItem,
        StorageHelper.StorageKeys.UserInfo,
        JSON.stringify(parsedUser),
      )

      yield put(uploadProfileImageSuccess())
    } else {
      alert("Unable to process your request!")
      yield put(uploadProfileImageFailed())
    }
  } catch (err) {
    alert("Unable to upload Image!")
    yield put(uploadProfileImageFailed())
  }
}

function* followUnFollowUser(action: any) {
  const request = action?.payload || {}
  try {
    yield put(setLoading(true))
    const res = yield call(axiosInstance.post, USER.FOLLOW_USER, request)
    if (res?.data) {
      yield put(setMyFollowings(res.data.myFollowings))
      yield put(setMyFollowers(res.data.myFollowers))
      yield put(setSearchUserFollowers(res.data.otherUserFollowers))
      yield put(setSearchUserFollowings(res.data.otherUserFollowings))
      yield put(setLoading(false))
    } else {
      yield put(setLoading(false))
      alert("Unable to process your request!")
    }
  } catch (err) {
    console.log(err)
    alert("something went wrong")
    yield put(setLoading(false))
  }
}

function* updateBioAndTitles(action: any) {
  const request = action?.payload || {}
  try {
    const res = yield call(axiosInstance.put, USER.UPDATE_BIO_AND_TITLES, request)

    if (res?.data) {
      yield put(updateBioAndTitlesSuccess())
    } else {
      yield put(updateBioAndTitlesFailed())
      alert("Unable to process your request!")
    }
  } catch (err) {
    console.log("update bio title error ", err)
    yield put(updateBioAndTitlesFailed())
  }
}

function* deleteAlbum(action: any) {
  try {
    const request = action?.payload || {}
    yield put(deleteAlbumFromStore({ album_id: request.tripId }))
    const res = yield call(axiosInstance.delete, posts.DELETE_ALBUM, { data: request })
    if (res?.data) {
      yield put(deleteAlbumSuccess())
    } else {
      yield put(deleteAlbumFailed())
      alert("Unable to process your request!")
    }
  } catch (err) {
    yield put(deleteAlbumFailed())
    alert("Unable to delete")
  }
}
function* reportUserProblem(action: any) {
  const request = action?.payload || {}

  try {
    yield put(reportProblemStart())
    const res = yield call(axiosInstance.post, reports.CREATE_REPORT, request)
    if (res?.data?.report_id) {
      yield put(reportProblemSuccess())
    } else {
      alert("Unable to report problem")
      yield put(reportProblemFailed())
    }
  } catch (err) {
    alert("Unable to report problem")
    yield put(reportProblemFailed())
  }
}

function* saveFcmToken(action: any) {
  try {
    const fcmToken = yield StorageHelper.getItem(StorageHelper.StorageKeys.FCM_TOKEN)
    if (fcmToken) {
      let request = {
        token: fcmToken,
        device: Platform.OS,
      }
      const res = yield call(axiosInstance.post, notifications.SAVE_FCM_TOKEN, request)
      if (res?.data) {
      } else {
        console.log("token is not updated in db")
      }
    }
  } catch (err) {
    console.log(err)
  }
}
function* updateNotifications(action: any) {
  const request = action?.payload || {}
  try {
    yield put(setNotificationsLoading(true))
    const res = yield call(axiosInstance.put, notifications.UPDATE_NOTIFICATIONS_SETTINGS, request)
    if (res?.data) {
      yield put(setNotificationsSettings(res.data))
      yield put(setNotificationsLoading(false))
    } else {
      yield put(setNotificationsLoading(false))
    }
  } catch (err) {
    console.log(err)
    yield put(setNotificationsLoading(false))
  }
}

function* searchUserByName(action: any) {
  try {
    let userName = action?.payload
    const res = yield call(axiosInstance.get, USER.SEARCH_PROFILE_BY_USER_NAME, {
      params: { userName: userName },
    })

    if (res?.data) {
      yield put(setSearchedUser(res.data.data))
      yield put(setSearchedUserAlbums(res.data.data.albums))
      yield put(setSearchUserLoading(false))
      NavigationService.navigate("OtherUserScreen", { user: res.data })
    } else {
      yield put(setSearchUserLoading(false))
    }
  } catch (err) {
    console.log(err)
    yield put(setSearchUserLoading(false))
  }
}

function* searchDestinationTravellers(action: any) {
  try {
    if (action.payload !== "") {
      // yield put(setSearchUserLoading(true))
      const language = yield select(UserSelector.userLanguage)

      const res = yield call(axiosInstance.post, USER.SEARCH_DESTIATION_TRAVELLERS, {
        txt: action.payload,
        language,
      })

      yield put(setSearchDestinatioTravellers(res.data))
      yield put(setSearchUserLoading(false))
    } else {
      yield put(setSearchUserLoading(false))
      yield put(resetSearchDestiationTravellers())
    }
  } catch (err) {
    yield put(setSearchUserLoading(false))
  }
}

function* getCommunityUserReel(action: any) {
  try {
    yield put(setSearchUserLoading(true))
    const { user_name } = action?.payload
    const res = yield call(axiosInstance.get, USER.GET_COMMUNITY_USER_REEL, {
      params: { userName: user_name, ...action?.payload },
    })

    if (res?.data) {
      const currentUser = yield select(UserSelector.currentUser)
      yield put(setSearchedUser(res.data.data))
      yield put(setSearchedUserAlbums(res.data.data.albums))
      yield put(setCommunityUserReel(res.data.reel))
      yield put(setSearchUserLoading(false))

      if (res.data.reel.length > 0) {
        console.log("res.data>>>>123", res.data)
        NavigationService.push("ContentViewScreen", {
          // isOtherUser: true,
          fromTrending: true,
          fromCommunity: true,
          profileData: currentUser,
          user_id: currentUser.user_id,
          posts: res.data.reel,
          spotData: res.data,
        })
      }
    } else {
      yield put(setSearchUserLoading(false))
    }
  } catch (err) {
    console.log(err)
    yield put(setSearchUserLoading(false))
  }
}

function* getMyLikes() {
  try {
    const res = yield call(axiosInstance.get, USER.GET_MY_LIKES)
    if (res?.data) {
      yield put(setMyLikes(res.data))
    }
  } catch (err) {
    console.log(err)
  }
}

function* getGoLink(action: any) {
  try {
    yield put(setLoading(true))
    const res = yield call(axiosInstance.get, USER.GET_GO_LINK, { params: action.payload })
    yield put(setLoading(false))
    if (res.statusCode === 200) {
      Linking.openURL(res.data.link)
    } else {
      alert("There is no link")
    }
  } catch (error: any) {
    alert(error.message)
    yield put(setLoading(false))
  }
}

export function* UserSaga() {
  yield takeLatest(UserActionTypes.DELETE_ACCOUNT_PROGRESS, deleteAccount)
  yield takeLatest(UserActionTypes.CHANNGE_PASSWORD_PROGRESS, updatePassword)
  yield takeLatest(UserActionTypes.CHANGE_PROFILE_PROGRESS, updateProfile)
  yield takeLatest(UserActionTypes.GET_PROFILE_PROGRESS, getProfile)
  yield takeLatest(UserActionTypes.UPLOAD_PROFILE_IMAGE_PROGRESS, updateProfileImage)
  yield takeLatest(UserActionTypes.FOLLOW_UN_FOLLOW_USER, followUnFollowUser)
  yield takeLatest(UserActionTypes.UPDATE_BIO_TITLE_START, updateBioAndTitles)
  yield takeLatest(UserActionTypes.DELETE_ALBUM_START, deleteAlbum)
  yield takeLatest(UserActionTypes.REPORT_PROBLEM, reportUserProblem)
  yield takeLatest(UserActionTypes.SAVE_FCM_TOKEN, saveFcmToken)
  yield takeLatest(UserActionTypes.UPDATE_NOTIFICATIONS_SETTINGS, updateNotifications)
  yield takeLatest(UserActionTypes.SEARCH_USER, searchUserByName)
  yield takeLatest(UserActionTypes.SEARCH_DESTINATION_TRAVELLERS, searchDestinationTravellers)
  yield takeLatest(UserActionTypes.GET_COMMUNITY_USER_REEL, getCommunityUserReel)
  yield takeLatest(UserActionTypes.GET_MY_LIKES, getMyLikes)
  yield takeLatest(UserActionTypes.GET_GO_LINK, getGoLink)
}
