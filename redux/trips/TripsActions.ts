import { Actions, TripActionTypes } from "./TripActionsTypes"

export function createTrip(payload): Actions {
  return {
    type: TripActionTypes.CREATE_TRIP,
    payload,
  }
}

export function getTrips(): Actions {
  return {
    type: TripActionTypes.GET_TRIPS,
  }
}
export function setTrips(payload): Actions {
  return {
    type: TripActionTypes.SET_TRIPS,
    payload,
  }
}
export function setTripsLoading(payload): Actions {
  return {
    type: TripActionTypes.SET_TRIPS_LOADING,
    payload,
  }
}
export function setTrip(payload): Actions {
  return {
    type: TripActionTypes.SET_TRIP,
    payload,
  }
}

export function getTrip(payload): Actions {
  return {
    type: TripActionTypes.GET_TRIP,
    payload,
  }
}

export function updateTrip(payload): Actions {
  return {
    type: TripActionTypes.UPDATE_TRIP,
    payload,
  }
}
export function getDestinations(payload): Actions {
  return {
    type: TripActionTypes.GET_DESTINATIONS,
    payload,
  }
}
export function setDestinations(payload): Actions {
  return {
    type: TripActionTypes.SET_DESTINATIONS,
    payload,
  }
}
export function reSetDestinations(): Actions {
  return {
    type: TripActionTypes.RESET_DESTINATIONS,
  }
}
export function setDestinationsLoading(payload): Actions {
  return {
    type: TripActionTypes.SET_DESTINATIONS_LOADING,
    payload,
  }
}
export function deleteTrip(payload): Actions {
  return {
    type: TripActionTypes.DELETE_TRIP,
    payload,
  }
}
export function deleteTripFromStore(payload): Actions {
  return {
    type: TripActionTypes.DELETE_TRIP_FROM_STORE,
    payload,
  }
}
