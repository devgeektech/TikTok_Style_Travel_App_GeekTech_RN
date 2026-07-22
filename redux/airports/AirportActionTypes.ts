export enum AirportTypes {
  SET_AIRPORTS = "[AIRPORT] SET_AIRPORTS",
  GET_AIRPORTS = "[AIRPORT] GET_AIRPORTS",
  SET_AIRPORTS_LOADING = "[AIRPORT] SET_AIRPORTS_LOADING",
}

export interface setAirports {
  type: AirportTypes.SET_AIRPORTS
  payload: any
}
export interface setAirportsLoading {
  type: AirportTypes.SET_AIRPORTS_LOADING
  payload: any
}
export interface getAirports {
  type: AirportTypes.GET_AIRPORTS
}

export type Actions = setAirports | setAirportsLoading | getAirports
