import { Actions, PassportActions } from "./PassportActionTypes"

import { PASSPORT } from "@api/Endpoint"
import { axiosInstance } from "@api/axios"
import { call, put, takeLatest, select, all, takeEvery } from "redux-saga/effects"

import {
  setCountries,
  savingPassportStart,
  savingPassportSucess,
  savingPassportFail,
  setUserCountries,
  deletingPassportCountyStart,
  deletingPassportCountySucess,
  deletingPassportCountyFail,
  setcontinent,
} from "./PassportAction"
function* getCountries(actions: any) {
  try {
    const res = yield call(axiosInstance.get, PASSPORT.GET_ALL_COUNTRIES)
    const { data = [] } = res || {}
    yield put(setCountries(data))
  } catch (err) {
    console.log("ERROR ===========> ", err)
    //yield put(setSpotProfileLoading(false))
    alert("Unable to process your request!")
  }
}

function* savingPassport(action: any) {
  try {
    yield put(savingPassportStart())
    const data = action.payload
    const res = yield call(axiosInstance.post, PASSPORT.ADD_PASSPORT_COUNTRIES, data)
    if (res) {
      yield put(savingPassportSucess(res.data))
    }
    if (res.statusCode !== 200) {
      yield put(savingPassportFail(res.data))
    }
  } catch (error) {
    console.log("ERROR ===========> ", error)
    yield put(savingPassportFail(false))
    alert(error.message)
  }
}

function* getUserCountries(actions: any) {
  try {
    const res = yield call(axiosInstance.get, PASSPORT.GET_USER_PASSPORT_COUNTRIES)
    const { data = [] } = res || {}
    yield put(setUserCountries(data))
  } catch (err) {
    console.log("ERROR ===========> ", err)
    //yield put(setSpotProfileLoading(false))
    alert("Unable to process your request!")
  }
}

function* deleteCountry(action: any) {
  try {
    yield put(deletingPassportCountyStart())
    const request: any = action.payload
    const res = yield call(axiosInstance.delete, PASSPORT.DELETE_PASSPORT_COUNTRY, {
      data: request,
    })
    if (res.statusCode === 200) {
      yield put(deletingPassportCountySucess(res.data))
    }
    if (res.statusCode !== 200) {
      yield put(deletingPassportCountyFail(res.data))
    }
  } catch (error) {
    console.log("ERROR ===========> ", error)
    yield put(savingPassportFail(false))
    alert("Unable to process your request!")
  }
}

function* getCountinent(actions: any) {
  try {
    const res = yield call(axiosInstance.get, PASSPORT.GET_CONTINENTS)
    const { data = [] } = res || {}
    yield put(setcontinent(data))
  } catch (err) {
    console.log("ERROR ===========> ", err)
    alert("Unable to process your request!")
  }
}

export function* PassportSaga() {
  yield takeLatest(PassportActions.GET_PASSPORT_COUNTRIES, getCountries)
  yield takeLatest(PassportActions.SAVING_PASSPORT_ACTION, savingPassport)
  yield takeLatest(PassportActions.GET_USER_PASSPORT_COUNTRIES, getUserCountries)
  yield takeLatest(PassportActions.DELETE_PASSPORT_COUNTRY_ACTION, deleteCountry)
  yield takeLatest(PassportActions.GET_CONTINETS, getCountinent)
}
