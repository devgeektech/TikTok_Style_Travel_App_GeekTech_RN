import { Actions, PassportActions } from "./PassportActionTypes"

export function getCountries(): Actions {
  return {
    type: PassportActions.GET_PASSPORT_COUNTRIES,
  }
}

export function setCountries(payload): Actions {
  return {
    type: PassportActions.SET_PASSPORT_COUNTRIES,
    payload,
  }
}
export function setCountriesLoading(payload): Actions {
  return {
    type: PassportActions.SET_PASSPORT_COUNTRIES_LOADING,
    payload,
  }
}

export const savingPassportStart = (): any => ({
  type: PassportActions.SAVING_PASSPORT_START,
})

export const savingPassportAction = (payload: any): any => ({
  type: PassportActions.SAVING_PASSPORT_ACTION,
  payload,
})
export const savingPassportSucess = (payload: any): any => ({
  type: PassportActions.SAVING_PASSPORT_SUCCESS,
  payload,
})
export const savingPassportFail = (payload: any): any => ({
  type: PassportActions.SAVING_PASSPORT_FAIL,
  payload,
})

export function getUserCountries(): Actions {
  return {
    type: PassportActions.GET_USER_PASSPORT_COUNTRIES,
  }
}

export function setUserCountries(payload): Actions {
  return {
    type: PassportActions.SET_USER_PASSPORT_COUNTRIES,
    payload,
  }
}
export function setUserCountriesLoading(): Actions {
  return {
    type: PassportActions.SET_USER_PASSPORT_COUNTRIES_LOADER,
  }
}

export const deletingPassportCountyStart = (): any => ({
  type: PassportActions.DELETE_PASSPORT_COUNTRY_ACTION_START,
})

export const deletingPassportCountyAction = (payload: any): any => ({
  type: PassportActions.DELETE_PASSPORT_COUNTRY_ACTION,
  payload,
})
export const deletingPassportCountySucess = (payload: any): any => ({
  type: PassportActions.DELETE_PASSPORT_COUNTRY_ACTION_SUCCESS,
  payload,
})
export const deletingPassportCountyFail = (payload: any): any => ({
  type: PassportActions.DELETE_PASSPORT_COUNTRY_ACTION_FAIL,
})

export function getContinets(): Actions {
  return {
    type: PassportActions.GET_CONTINETS,
  }
}

export function setcontinent(payload): Actions {
  return {
    type: PassportActions.SET_CONTINETS,
    payload,
  }
}

export const DefaultState = (): any => ({
  type: PassportActions.DEFAULT_PASSPORT_STATE,
})
