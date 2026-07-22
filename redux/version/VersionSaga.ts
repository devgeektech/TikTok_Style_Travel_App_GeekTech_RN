import { VerisonTypes } from "./VersionActionTypes"
import { versionSuccess, versionFail } from "./VersionAction"
import DeviceInfo from "react-native-device-info"
import { VERSION } from "@api/Endpoint"
import { axiosInstance } from "@api/axios"

import { call, put, delay, takeLatest } from "redux-saga/effects"
import NavigationService from "@navigation/NavigationService"
import { Platform } from "react-native"

function* fetchVersionsSaga(action: any) {
  try {
    const res = yield call(axiosInstance.get, VERSION.GET_VERSION)

    if (res?.data) {
      let data = res?.data
      // get version according to the platform
      const serverVersion = data
        .filter((item) => item.platform === Platform.OS)
        .map((item) => item.version)[0]

      const appVersion = parseFloat(DeviceInfo.getVersion())
      yield delay(1200)
      // if app version and server version doens't match move to update screen.
      if (appVersion !== parseFloat(serverVersion)) {
        NavigationService.navigateAndReset("UpdateVersion")
      }

      yield put(versionSuccess(res.data))
    } else {
      yield put(versionFail(false))
    }
  } catch (err) {
    yield put(versionFail(false))
  }
}

export function* VersionSaga() {
  yield takeLatest(VerisonTypes.FETCH_VERSION, fetchVersionsSaga)
}
