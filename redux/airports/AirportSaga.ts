import { AirportTypes } from "./AirportActionTypes"
import { setAirports, setAirportsLoading } from "./AirportActions"

import { AIRPORTS } from "@api/Endpoint"
import { axiosInstance } from "@api/axios"

import { call, put, takeLatest } from "redux-saga/effects"

function* getAirports() {
  try {
    yield put(setAirportsLoading(true))
    const res = yield call(axiosInstance.get, AIRPORTS.GET_AIRPORTS)
    if (res?.data) {
      yield put(setAirports(res.data))
      yield put(setAirportsLoading(false))
    } else {
      yield put(setAirportsLoading(false))
    }
  } catch (err) {
    console.log("fetching airport error ", err)
    yield put(setAirportsLoading(false))
  }
}

export function* AirportSaga() {
  yield takeLatest(AirportTypes.GET_AIRPORTS, getAirports)
}
