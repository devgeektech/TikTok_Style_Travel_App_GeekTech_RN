export const tripsSelectors = {
  tripsLoading: (state) => state.trips.loading,
  tripsList: (state) => state.trips.trips,
  currentTrip: (state) => state.trips.trip,
  destinations: (state) => state.trips.destinations,
  destinationsLoading: (state) => state.trips.destinationsLoading,
}
