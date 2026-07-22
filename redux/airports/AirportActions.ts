import { Actions, AirportTypes } from "./AirportActionTypes"

export function setAirports(payload): Actions {
  return {
    type: AirportTypes.SET_AIRPORTS,
    payload,
  }
}
export function setAirportsLoading(payload): Actions {
  return {
    type: AirportTypes.SET_AIRPORTS_LOADING,
    payload,
  }
}

export function getAirports(): Actions {
  return {
    type: AirportTypes.GET_AIRPORTS,
  }
}
