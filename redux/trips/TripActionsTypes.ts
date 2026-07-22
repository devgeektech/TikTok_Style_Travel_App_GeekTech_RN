export enum TripActionTypes {
  CREATE_TRIP = "[TRIP] CREATE_TRIP",
  GET_TRIPS = "[TRIP]  GET_TRIPS",
  SET_TRIPS = "[TRIP]  SET_TRIPS",
  SET_TRIP = "[TRIP]  SET_TRIP",
  SET_TRIPS_LOADING = "[TRIP]  SET_TRIPS_LOADING",
  GET_TRIP = "[TRIP]  GET_TRIP",
  UPDATE_TRIP = "[TRIP]  UPDATE_TRIP",
  GET_DESTINATIONS = "[TRIP]  GET_DESTINATIONS",
  SET_DESTINATIONS = "[TRIP]  SET_DESTINATIONS",
  RESET_DESTINATIONS = "[TRIP] RESET_DESTINATIONS",
  SET_DESTINATIONS_LOADING = "[TRIP] SET_DESTINATIONS_LOADING",
  DELETE_TRIP = "[TRIP] DELETE_TRIP",
  DELETE_TRIP_FROM_STORE = "[TRIP] DELETE_TRIP_FROM_STORE",
}

export interface createTrip {
  type: TripActionTypes.CREATE_TRIP
  payload: any
}
export interface getTrips {
  type: TripActionTypes.GET_TRIPS
}
export interface setTrips {
  type: TripActionTypes.SET_TRIPS
  payload: any
}
export interface setTripsLoading {
  type: TripActionTypes.SET_TRIPS_LOADING
  payload: any
}
export interface setTrip {
  type: TripActionTypes.SET_TRIP
  payload: any
}
export interface getTrip {
  type: TripActionTypes.GET_TRIP
  payload: any
}
export interface updateTrip {
  type: TripActionTypes.UPDATE_TRIP
  payload: any
}

export interface getDestinations {
  type: TripActionTypes.GET_DESTINATIONS
  payload: any
}
export interface setDestinations {
  type: TripActionTypes.SET_DESTINATIONS
  payload: any
}
export interface reSetDestinations {
  type: TripActionTypes.RESET_DESTINATIONS
}
export interface setDestinationsLoading {
  type: TripActionTypes.SET_DESTINATIONS_LOADING
  payload: any
}
export interface deleteTrip {
  type: TripActionTypes.DELETE_TRIP
  payload: any
}
export interface deleteTripFromStore {
  type: TripActionTypes.DELETE_TRIP_FROM_STORE
  payload: any
}

export type Actions =
  | createTrip
  | getTrips
  | setTrips
  | setTripsLoading
  | setTrip
  | getTrip
  | updateTrip
  | getDestinations
  | setDestinations
  | reSetDestinations
  | setDestinationsLoading
  | deleteTrip
  | deleteTripFromStore
