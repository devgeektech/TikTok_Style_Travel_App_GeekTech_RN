export enum VerisonTypes {
  FETCH_VERSION = "FETCH_VERSION",
  FETCH_VERSION_SUCCESS = "FETCH_VERSION_SUCCESS",
  FETCH_VERSION_FAILED = "FETCH_VERSION_FAILED",
}

export interface fetchVersion {
  type: VerisonTypes.FETCH_VERSION
}

export interface versionSuccess {
  type: VerisonTypes.FETCH_VERSION_SUCCESS
  payload: any
}

export interface versionFail {
  type: VerisonTypes.FETCH_VERSION_FAILED
  payload: any
}

export type Actions = fetchVersion | versionSuccess | versionFail
