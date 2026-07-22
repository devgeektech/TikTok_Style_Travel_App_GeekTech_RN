import { ComplaintTypes } from "./ComplaintActionTypes"
import { loadComplaintSuccess, loadComplaintFailed } from "./ComplaintActions"

import { COMPLAINTS } from "@api/Endpoint"
import { axiosInstance } from "@api/axios"

import { call, put, takeLatest } from "redux-saga/effects"

function* createPostComplaint(action) {
  try {
    const res = yield call(axiosInstance.post, COMPLAINTS.CREATE_COMPLAINT, action.payload)
    if (res?.data) {
      yield put(loadComplaintSuccess(res.data))
    } else {
      alert("Unable to process your request!")
      yield put(loadComplaintFailed())
    }
  } catch (err) {
    alert("Unable to process your request!")

    yield put(loadComplaintFailed())
  }
}

export function* ComplaintSaga() {
  yield takeLatest(ComplaintTypes.COMPLAINT_LOAD_PROGRESS, createPostComplaint)
}
