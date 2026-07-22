import { ICommunityTypes } from "./ICommunityTypes"
import { loadCommunityFailed, loadCommunitySuccess, setRefreshLoading } from "./CommunityActions"

import { communities } from "@api/Endpoint"
import { axiosInstance } from "@api/axios"

import { call, put, takeLatest } from "redux-saga/effects"

function* getMyCommunity() {
  try {
    const res = yield call(axiosInstance.get, communities.GET_MY_COMMUNITY)
    if (res?.data) {
      yield put(loadCommunitySuccess(res.data.community))
    } else {
      alert("Unable to process your request!")
      yield put(loadCommunityFailed())
    }
  } catch (err) {
    alert("Unable to process your request!")

    yield put(loadCommunityFailed())
  }
}
function* refreshMyCommunity() {
  try {
    yield put(setRefreshLoading(true))
    const res = yield call(axiosInstance.get, communities.GET_MY_COMMUNITY)
    if (res?.data) {
      yield put(loadCommunitySuccess(res.data.community))
      yield put(setRefreshLoading(false))
    } else {
      yield put(setRefreshLoading(false))
    }
  } catch (err) {
    yield put(setRefreshLoading(false))
  }
}

export function* CommunitySaga() {
  yield takeLatest(ICommunityTypes.COMMUNITIES_LOAD_PROGRESS, getMyCommunity)
  yield takeLatest(ICommunityTypes.COMMUNITY_REFRESH, refreshMyCommunity)
}
