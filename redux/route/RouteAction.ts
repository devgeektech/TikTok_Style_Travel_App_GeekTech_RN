import { IBOTTOM_ROUTE, IRouteType } from "./IRouteType"

export function setBottomRoute(payload): IBOTTOM_ROUTE {
  return {
    type: IRouteType.SET_BOTTOM_ROUTE,
    payload,
  }
}
