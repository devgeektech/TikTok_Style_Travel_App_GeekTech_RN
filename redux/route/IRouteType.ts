export enum IRouteType {
  SET_BOTTOM_ROUTE = "[ROUTE] SET_BOTTOM_ROUTE",
}

export interface IBOTTOM_ROUTE {
  type: IRouteType.SET_BOTTOM_ROUTE
  payload
}

export type Actions = IBOTTOM_ROUTE
