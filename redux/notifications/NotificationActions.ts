import { Actions, INotificationTypes } from "./INotificationTypes"

export function notificationProgress(): Actions {
  return {
    type: INotificationTypes.NOTIFICATIONS_PROGRESS,
  }
}

export function notificationSuccess(payload): Actions {
  return {
    type: INotificationTypes.NOTIFICATIONS_SUCCESS,
    payload,
  }
}

export function notificationFailed(): Actions {
  return {
    type: INotificationTypes.NOTIFICATIONS_FAILED,
  }
}
export function setNotificationsLoading(payload): Actions {
  return {
    type: INotificationTypes.SET_NOTIFICATIONS_LOADING,
    payload,
  }
}

export function setNotificationOpenned(payload): Actions {
  return {
    type: INotificationTypes.SET_NOTIFICATIONS_OPENNED,
    payload,
  }
}
export function openNotificationPost(payload): Actions {
  return {
    type: INotificationTypes.OPEN_NOTIFICATION_POST,
    payload,
  }
}
