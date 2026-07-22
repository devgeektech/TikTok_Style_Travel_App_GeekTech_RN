import { AuthActionTypes } from "./AuthActionTypes"

const INITIAL_STATE = {
  initLoading: false,
  userData: null,
  loading: false,
  error: false,
  errorMessage: "",
  loginCompleted: false,
  registerCompleted: false,
  errorRegister: false,
  errorMessageRegister: "",
  logoutLoader: false,
}

export const AuthReducer = (state = INITIAL_STATE, action) => {
  switch (action.type) {
    case AuthActionTypes.LOGIN_USER_START:
      return {
        ...state,
        userData: null,
        loading: true,
        error: false,
        errorMessage: "",
        loginCompleted: false,
        registerCompleted: false,
        errorRegister: false,
        errorMessageRegister: "",
      }

    case AuthActionTypes.LOGIN_USER_SUCCESS:
      return {
        ...state,
        loading: false,
        loginCompleted: true,
        error: false,
        errorMessage: "",
        userData: action.payload,
        initLoading: false,
      }
    case AuthActionTypes.CHECKING_USER_LOGGED_INIT:
      return {
        ...state,
        initLoading: true,
      }
    case AuthActionTypes.CHECKING_USER_LOGGED_FAIL:
      return {
        ...state,
        initLoading: false,
      }
    case AuthActionTypes.LOGIN_USER_FAIL:
      return {
        ...state,
        error: true,
        loading: false,
        errorMessage: action.payload,
      }

    case AuthActionTypes.REGISTER_USER_START:
      return {
        ...state,
        userData: null,
        loading: true,
        error: false,
        errorMessage: "",
        loginCompleted: false,
        registerCompleted: false,
        errorRegister: false,
        errorMessageRegister: "",
      }

    case AuthActionTypes.REGISTER_USER_SUCCESS:
      return {
        ...state,
        loading: false,
        userData: action.payload,
        registerCompleted: true,
      }

    case AuthActionTypes.REGISTER_USER_FAIL:
      return {
        ...state,
        error: true,
        loading: false,
        userData: null,
        errorMessageRegister: action.payload,
        registerCompleted: false,
      }
    case AuthActionTypes.LOGOUT_USER_INIT:
      return {
        ...state,
        logoutLoader: true,
      }
    case AuthActionTypes.UPDATE_PROFILE_IMAGE:
      return {
        ...state,
        userData: { ...state.userData, thumbnail: action.payload },
      }
    case AuthActionTypes.LOGOUT_USER_FAIL:
      return {
        ...state,
        logoutLoader: false,
      }
    case AuthActionTypes.FORGET_PASSWORD_START:
      return {
        ...state,
        initLoading: true,
      }
    case AuthActionTypes.FORGET_PASSWORD_SUCCESS:
      return {
        ...state,
        initLoading: false,
      }
    case AuthActionTypes.FORGET_PASSWORD_FAIL:
      return {
        ...state,
        initLoading: false,
      }

    default:
      return state
  }
}
