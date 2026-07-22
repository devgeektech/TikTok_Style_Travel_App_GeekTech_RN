import { ComplaintTypes, Actions } from "./ComplaintActionTypes"

const INITIAL_STATE: ComplaintState = {
  loading: false,
  success: false,
}

export const ComplaintReducer = (state = INITIAL_STATE, actions: Actions) => {
  switch (actions.type) {
    case ComplaintTypes.COMPLAINT_LOAD_PROGRESS:
      return {
        ...state,
        loading: true,
      }

    case ComplaintTypes.COMPLAINT_LOAD_SUCCESS:
      return {
        ...state,
        loading: false,
        success: true,
      }

    case ComplaintTypes.COMPLAINT_LOAD_FAILED:
      return {
        ...state,
        loading: false,
      }
    case ComplaintTypes.SET_COMPLAINT_SUCCESS:
      return {
        ...state,
        success: actions.payload,
      }

    default:
      return state
  }
}
