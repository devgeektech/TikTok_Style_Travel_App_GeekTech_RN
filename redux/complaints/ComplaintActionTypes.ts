export enum ComplaintTypes {
  COMPLAINT_LOAD_PROGRESS = "[COMPLAINT] COMPLAINT_LOAD_PROGRESS",
  COMPLAINT_LOAD_SUCCESS = "[COMPLAINT] COMPLAINT_LOAD_SUCCESS",
  COMPLAINT_LOAD_FAILED = "[COMPLAINT] COMPLAINT_LOAD_FAILED",

  SET_COMPLAINT_SUCCESS = "[COMPLAINT] SET_COMPLAINT_SUCCESS",
}

export interface complaintProgress {
  type: ComplaintTypes.COMPLAINT_LOAD_PROGRESS
  payload: any
}

export interface complaintSuccess {
  type: ComplaintTypes.COMPLAINT_LOAD_SUCCESS
  payload: any
}

export interface complaintFailed {
  type: ComplaintTypes.COMPLAINT_LOAD_FAILED
}

export interface setComplaintSuccess {
  type: ComplaintTypes.SET_COMPLAINT_SUCCESS
  payload: boolean
}

export type Actions = complaintProgress | complaintSuccess | complaintFailed | setComplaintSuccess
