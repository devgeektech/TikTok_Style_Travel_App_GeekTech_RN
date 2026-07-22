export enum INotificationTypes {
  NOTIFICATIONS_PROGRESS = "[NOTIFICATIONS] NOTIFICATIONS_PROGRESS",
  NOTIFICATIONS_SUCCESS = "[NOTIFICATIONS] NOTIFICATIONS_SUCCESS",
  NOTIFICATIONS_FAILED = "[NOTIFICATIONS] NOTIFICATIONS_FAILED",

  SET_NOTIFICATIONS_LOADING = "[NOTIFICATIONS] SET_NOTIFICATIONS_LOADING",
  SET_NOTIFICATIONS_OPENNED = "[NOTIFICATIONS] SET_NOTIFICATIONS_OPENNED",
  OPEN_NOTIFICATION_POST = "[NOTIFICATIONS] OPEN_NOTIFICATION_POST",
}

export interface NotificationProgress {
  type: INotificationTypes.NOTIFICATIONS_PROGRESS
}

export interface NotificationSuccess {
  type: INotificationTypes.NOTIFICATIONS_SUCCESS
  payload
}

export interface NotificationFailed {
  type: INotificationTypes.NOTIFICATIONS_FAILED
}
export interface setNotificationsLoading {
  type: INotificationTypes.SET_NOTIFICATIONS_LOADING
  payload
}

export interface setNotificationOpen {
  type: INotificationTypes.SET_NOTIFICATIONS_OPENNED
  payload
}

export interface openNotificationPost {
  type: INotificationTypes.OPEN_NOTIFICATION_POST
  payload
}

export type Actions =
  | NotificationProgress
  | NotificationSuccess
  | NotificationFailed
  | setNotificationsLoading
  | setNotificationOpen
  | openNotificationPost
