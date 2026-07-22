import { Actions, TripActionTypes } from "./TripActionsTypes"

const INITIAL_STATE = {
  loading: false,
  trips: [],
  trip: {},
  destinations: [],
  destinationsLoading: false,
}

export const TripsReducer = (state = INITIAL_STATE, action: Actions) => {
  switch (action.type) {
    case TripActionTypes.SET_TRIPS:
      return {
        ...state,
        trips: action.payload,
      }
    case TripActionTypes.SET_TRIPS_LOADING:
      return {
        ...state,
        loading: action.payload,
      }
    case TripActionTypes.SET_TRIP:
      return {
        ...state,
        trip: action.payload,
      }
    case TripActionTypes.SET_DESTINATIONS_LOADING:
      return {
        ...state,
        destinationsLoading: action.payload,
      }
    case TripActionTypes.SET_DESTINATIONS:
      return {
        ...state,
        destinations: action.payload,
      }
    case TripActionTypes.RESET_DESTINATIONS:
      return {
        ...state,
        destinations: [],
      }
    case TripActionTypes.DELETE_TRIP_FROM_STORE:
      return {
        ...state,
        trips: state.trips.filter(
            (item) => item?.trip_id !== action.payload.trip_id,
        ),
      }

    default:
      return state
  }
}
