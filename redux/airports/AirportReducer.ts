import { AirportTypes, Actions } from "./AirportActionTypes"

const INITIAL_STATE = {
  loading: false,
  airportList: [],
}

export const AirportReducer = (state = INITIAL_STATE, action: Actions) => {
  switch (action.type) {
    case AirportTypes.SET_AIRPORTS:
      return {
        ...state,
        airportList: action.payload,
      }

    case AirportTypes.SET_AIRPORTS_LOADING:
      return {
        ...state,
        loading: action.payload,
      }

    default:
      return state
  }
}
