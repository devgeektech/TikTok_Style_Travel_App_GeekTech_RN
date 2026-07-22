import { AuthActionTypes } from "./AuthActionTypes"
import * as actions from "./AuthActions"

import { AUTH } from "@api/Endpoint"
import { axiosInstance } from "@api/axios"
import StorageHelper from "@helpers/StorageHelper"
import { generateRandomPassword } from "@helpers/common"
import NavigationService from "@navigation/NavigationService"
import { all, call, delay, put, takeLatest } from "redux-saga/effects"
import { useLanguageHelper } from "@helpers/LanguageHelper"
import { runAdjustEvent } from "@helpers/UtilsHelper"
import { Amplitude } from "@amplitude/react-native"
import { enviornment } from "@helpers/config"

function* checkUserSession() {
  try {
    yield put(actions.checkStoreUserAndLoginInit())

    const userData = yield StorageHelper.getItem(StorageHelper.StorageKeys.UserInfo)
    const token = yield StorageHelper.getItem(StorageHelper.StorageKeys.TOKEN)

    if (userData && token) {
      yield delay(1000)
      yield put(actions.loginUserSuccess(JSON.parse(userData)))
      // NavigationService.navigate("BottomTabNavigator")
      NavigationService.navigateAndReset("BottomTabNavigator")
    } else {
      yield put(actions.checkStoreUserAndLoginFail())
    }
  } catch (error) {
    if (error && error.message) {
      yield put(actions.checkStoreUserAndLoginFail())
    }
    console.log({ error })
  }
}

function* loginUser(action) {
  try {
    yield put(actions.authLoginStart())
    const request = action.payload

    //adjust event for login
    runAdjustEvent("952mgt")

    const res = yield call(axiosInstance.post, AUTH.AUTH_LOGIN, request)

    if (res.data && res?.data?.user_id) {
      yield all([
        call(StorageHelper.saveItem, StorageHelper.StorageKeys.UserInfo, JSON.stringify(res.data)),
        call(StorageHelper.saveItem, StorageHelper.StorageKeys.TOKEN, res.data.token),
      ])
      yield put(actions.loginUserSuccess(res.data))
      // NavigationService.navigate("BottomTabNavigator")
      runAdjustEvent("k5r75r") //Adjust login success event

      NavigationService.navigateAndReset("BottomTabNavigator")
    } else {
      alert("Incorrect email address or password")

      throw Error("Failed")
    }
  } catch (error) {
    if (error?.message) {
      alert("Incorrect email address or password")
      yield put(actions.loginUserFail("Something Went wrong"))
    }
  }
}

function* registerUser(action) {
  try {
    yield put(actions.registerUserStart())

    const {
      email = "",
      password = "",
      userName = "",
      dateOfBirth = "",
      airportReference = "",
      thumbnail = "",
      gender = "",
      airport_id,
    } = action?.payload

    const request = {
      email: email.toLowerCase(),
      password: password == "" ? generateRandomPassword() : password,
      username: userName.toLowerCase(),
      birthday: dateOfBirth,
      current_location: airportReference,
      airport: airportReference,
      gender,
      thumbnail,
      airport_id: airport_id,
    }

    const res = yield call(axiosInstance.post, AUTH.REGISTER_USER, request)

    if (res && res.data && res.data.user_id) {
      yield all([
        call(StorageHelper.saveItem, StorageHelper.StorageKeys.UserInfo, JSON.stringify(res.data)),
        call(StorageHelper.saveItem, StorageHelper.StorageKeys.TOKEN, res.data.token),
      ])
      yield put(actions.registerUserSuccess(res?.data))

      const ampInstance = Amplitude.getInstance()
      ampInstance.init(`${enviornment.AMPLITUDE_API}`)

      ampInstance.logEvent("SIGN_IN_COMPLETED", {
        user_id: res.data.user_id,
        username: userName.toLowerCase(),
        event_trigger_from: "User registration",
      })

      NavigationService.navigate("WelcomeScreen")
    } else {
      throw Error("Failed")
    }
  } catch (error) {
    if (error?.message) {
      alert(error?.message)
      yield put(actions.registerUserFail("Something Went wrong"))
    }
  }
}
function* socialLogin(action?: any) {
  try {
    const { email = "" } = action.payload

    const request = {
      email,
    }
    const res = yield call(axiosInstance.post, AUTH.SOCIAL_LOGIN, request)
    if (res?.data?.isNewUser === true) {
      NavigationService.navigate("AppIntroScreen", {
        email,
        socialAttempt: true,
      })
    } else if (res?.data?.isNewUser === false) {
      yield all([
        call(StorageHelper.saveItem, StorageHelper.StorageKeys.UserInfo, JSON.stringify(res.data)),
        call(StorageHelper.saveItem, StorageHelper.StorageKeys.TOKEN, res.data.token),
      ])
      yield put(actions.registerUserSuccess(res?.data))
      // NavigationService.navigate("BottomTabNavigator")
      runAdjustEvent("k5r75r") //Adjust login success event

      NavigationService.navigateAndReset("BottomTabNavigator")
    } else {
      throw new Error("Something Went Wrong")
    }
  } catch (error) {
    console.log({ error })
  }
}

function* userLogout() {
  try {
    yield put(actions.logoutUserInit())

    const res = yield call(axiosInstance.post, AUTH.LOGOUT, {})

    if (res?.data?.logout) {
      // NavigationService.navigate("AuthScreen", { isLogOut: true })
      NavigationService.navigateAndResetWithParams("AuthScreen", { isLogOut: true })

      yield put(actions.logoutUserSuccess())
    } else {
      yield put(actions.logoutUserFailed())
    }
  } catch (error) {
    yield put(actions.logoutUserFailed())
  }
}

function* forgetPassword(action?: any) {
  const req = action.payload || {}

  try {
    yield put(actions.forgetPasswordStart())
    const res = yield call(axiosInstance.put, AUTH.FORGET_PASSWORD, req)
    console.log({ res })

    if (res?.statusCode === 200) {
      yield put(actions.forgetPasswordSuccess())
      alert("We have sent you an email with a new password")
    } else {
      alert("Email you provided doesn't exist")
      yield put(actions.forgetPasswordFailed())
    }
  } catch (error) {
    alert("Email you provided doesn't exist")
    yield put(actions.forgetPasswordFailed())
  }
}

export function* AuthSaga() {
  yield takeLatest(AuthActionTypes.CHECKING_USER_LOGGED_START, checkUserSession)
  yield takeLatest(AuthActionTypes.AUTH_LOGIN_ACTION, loginUser)
  yield takeLatest(AuthActionTypes.REGISTER_USER, registerUser)
  yield takeLatest(AuthActionTypes.SOCIAL_LOGIN_ACTION, socialLogin)
  yield takeLatest(AuthActionTypes.LOGOUT_USER, userLogout)
  yield takeLatest(AuthActionTypes.FORGET_PASSWORD, forgetPassword)
}
