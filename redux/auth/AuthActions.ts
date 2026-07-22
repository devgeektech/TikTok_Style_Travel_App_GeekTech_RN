import { AuthActionTypes } from "./AuthActionTypes"

// Login Actions
export const authLoginStart = (): any => ({
  type: AuthActionTypes.LOGIN_USER_START,
})
export const authLoginAction = (payload: any): any => ({
  type: AuthActionTypes.AUTH_LOGIN_ACTION,
  payload,
})
export const loginUserSuccess = (payload: any): any => ({
  type: AuthActionTypes.LOGIN_USER_SUCCESS,
  payload,
})
export const loginUserFail = (payload: any): any => ({
  type: AuthActionTypes.LOGIN_USER_FAIL,
  payload,
})

// Register Actions

export const registerUser = (payload: any): any => ({
  type: AuthActionTypes.REGISTER_USER,
  payload,
})
export const registerUserStart = (): any => ({
  type: AuthActionTypes.REGISTER_USER_START,
})

export const registerUserFail = (payload: any): any => ({
  type: AuthActionTypes.REGISTER_USER_FAIL,
  payload,
})

export const registerUserSuccess = (payload: any): any => ({
  type: AuthActionTypes.REGISTER_USER_SUCCESS,
  payload,
})

// Social Login Actions

export const socialLoginAction = (payload: any): any => ({
  type: AuthActionTypes.SOCIAL_LOGIN_ACTION,
  payload,
})
export const socialLoginStart = (): any => ({
  type: AuthActionTypes.SOCIAL_LOGIN_START,
})

export const socialLoginSuccess = (payload: any): any => ({
  type: AuthActionTypes.SOCIAL_LOGIN_SUCCESS,
  payload,
})

export const socialLoginFail = (payload: any): any => ({
  type: AuthActionTypes.SOCIAL_LOGIN_FAIL,
  payload,
})

//CheckStoreUserAndLogin

export const checkStoreUserAndLoginInit = () => ({
  type: AuthActionTypes.CHECKING_USER_LOGGED_INIT,
})
export const checkStoreUserAndLogin = () => ({
  type: AuthActionTypes.CHECKING_USER_LOGGED_START,
})

export const checkStoreUserAndLoginFail = () => ({
  type: AuthActionTypes.CHECKING_USER_LOGGED_FAIL,
})

export const checkStoreUserAndLoginSuccess = () => ({
  type: AuthActionTypes.CHECKING_USER_LOGGED_SUCCESS,
})
//Logout actions
export const logoutUserInit = () => ({
  type: AuthActionTypes.LOGOUT_USER_INIT,
})
export const logoutUser = () => ({
  type: AuthActionTypes.LOGOUT_USER,
})
export const logoutUserSuccess = () => ({
  type: AuthActionTypes.LOGOUT_USER_START,
})
export const logoutUserFailed = () => ({
  type: AuthActionTypes.LOGOUT_USER_FAIL,
})

export const updateUserProfileImage = (payload: any): any => ({
  type: AuthActionTypes.UPDATE_PROFILE_IMAGE,
  payload,
})

export const forgetPassword = (payload: any): any => ({
  type: AuthActionTypes.FORGET_PASSWORD,
  payload,
})
export const forgetPasswordStart = (): any => ({
  type: AuthActionTypes.FORGET_PASSWORD_START,
})
export const forgetPasswordSuccess = (): any => ({
  type: AuthActionTypes.FORGET_PASSWORD_SUCCESS,
})
export const forgetPasswordFailed = (): any => ({
  type: AuthActionTypes.FORGET_PASSWORD_FAIL,
})
