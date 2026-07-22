import { Actions, INotificationTypes } from "./INotificationTypes"

const INITIAL_STATE: NotificationState = {
  notificationList: [],
  loading: false,
}

export const NotificationReducer = (state = INITIAL_STATE, actions: Actions) => {
  switch (actions.type) {
    case INotificationTypes.NOTIFICATIONS_PROGRESS:
      return {
        ...state,
        loading: true,
      }

    case INotificationTypes.NOTIFICATIONS_SUCCESS:
      return {
        ...state,
        loading: false,
        notificationList: actions.payload,
      }

    case INotificationTypes.NOTIFICATIONS_FAILED:
      return {
        ...state,
        loading: false,
      }
    case INotificationTypes.SET_NOTIFICATIONS_LOADING: {
      return {
        ...state,
        loading: actions?.payload,
      }
    }

    default:
      return state
  }
}
