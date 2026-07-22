import { axiosInstance } from "@api/axios"
import { notifications } from "@api/Endpoint"
import { call, put, select, takeLatest } from "@redux-saga/core/effects"

import { INotificationTypes } from "./INotificationTypes"
import { notificationFailed, notificationSuccess } from "./NotificationActions"
import { NotificationsSelector } from "./NotificationsSelector"

import { setSearchUserLoading, setSearchedUser } from "@redux/user/UserActions"
import NavigationService from "@navigation/NavigationService"
import { setSearchedUserAlbums } from "@redux/albums/AlbumsActions"
import { USER } from "@api/Endpoint"
import { UserSelector } from "@redux/user/UserSelector"
import { albumSelectors } from "@redux/albums/AlbumsSelectors"

function* getAllNotifications() {
  try {
    const response = yield call(axiosInstance.get, notifications.GET_ALL)

    if (response?.data) {
      yield put(notificationSuccess([...response?.data]))
    } else {
      yield put(notificationFailed())
    }
  } catch (err) {
    console.log(err)
    yield put(notificationFailed())
  }
}

//Set all notifications to read/openned
function* setNotificationOpenned(actions) {
  try {
    const req = {
      notification_id: actions?.payload,
    }

    const response = yield call(axiosInstance.put, notifications.OPEN_ALL_NOTIFICATIONS)

    //local update of notificaions
    const notificationList = yield select(NotificationsSelector.notificationList)
    for (let i = 0; i < notificationList.length; i++) {
      notificationList[i].isOpen = true
    }
    yield put(notificationSuccess([...notificationList]))

    //update on server
  } catch (err) {
    console.log(`Notification update failed! ${err}`)
  }
}

function* openNotificationPost(action: any) {
  try {
    let notification = action?.payload
    const { post_id, album_id } = notification
    const currentUser = yield select(UserSelector.currentUser)
    const myAlbums = yield select(albumSelectors.myAlbums)
    let selectedAlbum = myAlbums?.filter((item) => item.album_id === album_id)[0]
    let selectedPost = selectedAlbum?.posts.filter((item) => item.post_id === post_id)[0]
    NavigationService.navigate("ContentViewScreen", {
      posts: [selectedPost],
      profileData: currentUser,
      albumId: album_id,
      user_id: currentUser.user_id,
      fromWishlist: true,
    })
  } catch (err) {
    console.log(err)
    yield put(setSearchUserLoading(false))
  }
}

export function* NotificationSaga() {
  yield takeLatest(INotificationTypes.NOTIFICATIONS_PROGRESS, getAllNotifications)
  yield takeLatest(INotificationTypes.SET_NOTIFICATIONS_OPENNED, setNotificationOpenned)
  yield takeLatest(INotificationTypes.OPEN_NOTIFICATION_POST, openNotificationPost)
}
