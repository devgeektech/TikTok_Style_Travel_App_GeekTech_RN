import { Actions, IRouteType } from "./IRouteType"

const INITIAL_STATE = {
  route: {
    routeName: "DiscoverStack",
  },
}

export const RouteReducer = (state = INITIAL_STATE, actions: Actions) => {
  switch (actions.type) {
    case IRouteType.SET_BOTTOM_ROUTE:
      return {
        ...state,
        route: actions.payload,
      }

    default:
      return state
  }
}
