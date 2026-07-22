import { Actions, VerisonTypes } from "./VersionActionTypes"

export function fetchVersion(): Actions {
  return {
    type: VerisonTypes.FETCH_VERSION,
  }
}
export const versionSuccess = (payload: any): any => ({
  type: VerisonTypes.FETCH_VERSION_SUCCESS,
  payload,
})
export const versionFail = (payload: any): any => ({
  type: VerisonTypes.FETCH_VERSION_FAILED,
  payload,
})
