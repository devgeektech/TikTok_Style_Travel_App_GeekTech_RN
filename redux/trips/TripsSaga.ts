import {
  setTrips,
  setTripsLoading,
  setTrip,
  getTrips,
  setDestinations,
  setDestinationsLoading,
  deleteTripFromStore,
} from "./TripsActions"
import { TripActionTypes } from "./TripActionsTypes"

import { TRIPS } from "@api/Endpoint"
import { axiosInstance } from "@api/axios"
import { call, put, takeLatest } from "redux-saga/effects"

import NavigationService from "@navigation/NavigationService"

function* createTrip(actions: any) {
  try {
    yield put(setTripsLoading(true))
    const { requestObject } = actions.payload || {}
    const res = yield call(axiosInstance.post, TRIPS.CREATE_TRIP, requestObject)

    if (res?.data) {
      console.log("created trip ", res.data)
      yield put(setTrip(res.data))
      NavigationService.navigate("TripScreen")
      yield put(getTrips())
      yield put(setTripsLoading(false))
    } else {
      yield put(setTripsLoading(false))
    }
  } catch (err) {
    console.log("create trip err ", err)
    yield put(setTripsLoading(false))
  }
}
function* getTripsFromDB() {
  try {
    yield put(setTripsLoading(true))

    const res = yield call(axiosInstance.get, TRIPS.GET_TRIPS)

    if (res?.data) {
      console.log("trips ", res.data)
      yield put(setTripsLoading(false))
      yield put(setTrips(res?.data))
    } else {
      yield put(setTripsLoading(false))
    }
  } catch (err) {
    yield put(setTripsLoading(false))
  }
}
function* deleteTrip(actions: any) {
  try {
    yield put(setTripsLoading(true))

    const request: any = actions.payload || {}
    const res = yield call(axiosInstance.delete, TRIPS.DELETE_TRIP, { data: request })
    if (res.data) {
      yield put(deleteTripFromStore(request))
      yield put(setTripsLoading(false))
    } else {
      yield put(setTripsLoading(false))

      alert("Unable to process your request!")
    }
  } catch (err) {
    yield put(setTripsLoading(false))
    alert("Unable to process your request!")
  }
}
function* getTripFromDB(action: any) {
  try {
    const { trip_id, shouldNavigate } = action.payload
    yield put(setTripsLoading(true))

    const res = yield call(axiosInstance.get, TRIPS.GET_TRIP, {
      params: { trip_id: trip_id },
    })

    if (res?.data) {
      console.log("trip ", res.data)
      yield put(setTripsLoading(false))
      yield put(setTrip(res?.data))
      if (shouldNavigate) {
        NavigationService.navigate("TripScreen", {
          screen: "TripScreen",
        })
      }
      yield put(getTrips())
    } else {
      yield put(setTripsLoading(false))
    }
  } catch (err) {
    yield put(setTripsLoading(false))
  }
}

function* updateTrip(actions: any) {
  try {
    yield put(setTripsLoading(true))
    const { requestObject } = actions.payload || {}
    const res = yield call(axiosInstance.put, TRIPS.UPDATE_TRIP, requestObject)

    if (res?.data) {
      console.log("updated trip ", res.data)
      yield put(setTrip(res.data))
      NavigationService.navigate("TripScreen", { update: true })
      yield put(getTrips())
      yield put(setTripsLoading(false))
    } else {
      yield put(setTripsLoading(false))
    }
  } catch (err) {
    console.log("updating trip err ", err)
    yield put(setTripsLoading(false))
  }
}

function* getSearchedDestinations(action: any) {
  const { searchText } = action.payload
  if (searchText && searchText?.length >= 3) {
    try {
      const { searchText, language } = action.payload
      yield put(setDestinationsLoading(true))
      const res = yield call(axiosInstance.get, TRIPS.GET_DESTINATIONS, {
        params: { searchText: searchText, language },
      })

      if (res?.data) {
        console.log("destinations data ", res.data)
        yield put(setDestinationsLoading(false))
        yield put(setDestinations(res?.data))
      } else {
        yield put(setDestinationsLoading(false))
      }
    } catch (err) {
      console.log("err ", err)
      yield put(setDestinationsLoading(false))
    }
  }
}

export function* TripsSaga() {
  yield takeLatest(TripActionTypes.CREATE_TRIP, createTrip)
  yield takeLatest(TripActionTypes.GET_TRIPS, getTripsFromDB)
  yield takeLatest(TripActionTypes.GET_TRIP, getTripFromDB)
  yield takeLatest(TripActionTypes.UPDATE_TRIP, updateTrip)
  yield takeLatest(TripActionTypes.GET_DESTINATIONS, getSearchedDestinations)
  yield takeLatest(TripActionTypes.DELETE_TRIP, deleteTrip)
  yield takeLatest(TripActionTypes.DELETE_TRIP_FROM_STORE, deleteTripFromStore)
}
