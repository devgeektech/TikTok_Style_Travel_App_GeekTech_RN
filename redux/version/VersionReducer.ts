import { Actions, VerisonTypes } from "./VersionActionTypes"

const INITIAL_STATE = {
  loading: false,
  data: [],
}

export const VersionReducer = (state = INITIAL_STATE, actions: Actions) => {
  switch (actions.type) {
    case VerisonTypes.FETCH_VERSION:
      return {
        ...state,
      }
    case VerisonTypes.FETCH_VERSION_SUCCESS:
      return {
        ...state,
        data: actions.payload,
      }
    default:
      return state
  }
}
