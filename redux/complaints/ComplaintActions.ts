import { Actions, ComplaintTypes } from "./ComplaintActionTypes"

export function createComplaint(payload): Actions {
  return {
    type: ComplaintTypes.COMPLAINT_LOAD_PROGRESS,
    payload,
  }
}

export function loadComplaintSuccess(payload): Actions {
  return {
    type: ComplaintTypes.COMPLAINT_LOAD_SUCCESS,
    payload,
  }
}

export function loadComplaintFailed(): Actions {
  return {
    type: ComplaintTypes.COMPLAINT_LOAD_FAILED,
  }
}
export function setComplaintSuccess(payload): Actions {
  return {
    type: ComplaintTypes.SET_COMPLAINT_SUCCESS,
    payload,
  }
}
