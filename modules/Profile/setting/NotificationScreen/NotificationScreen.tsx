import SwitchItem from "./components/SwitchItem"

import { Heading5 } from "@components/Text"
import { styles } from "@styles/NotificationScreenStyles"
import React, { useEffect, useState } from "react"
import { View } from "react-native"
import { KeyboardAwareScrollView } from "react-native-keyboard-aware-scroll-view"
import { useDispatch, useSelector } from "react-redux"
import { UserSelector } from "@redux/user/UserSelector"
import { NotificationsSelector } from "@redux/notifications/NotificationsSelector"
import OverlaySpinner from "react-native-loading-spinner-overlay"
import Theme from "@styles/Theme"
import { updateNotificationsSettings } from "@redux/user/UserActions"
import { useLanguageHelper } from "@helpers/LanguageHelper"
const NotificationScreen = () => {
  const likes_notifications_enabled = useSelector(UserSelector.likes_notifications_enabled)
  const trips_notifications_enabled = useSelector(UserSelector.trips_notifications_enabled)
  const followers_notifications_enabled = useSelector(UserSelector.followers_notifications_enabled)
  const [likesNotifications, setLikesNotifications] = useState(likes_notifications_enabled)
  const [tripsNotifications, setTripsNotifications] = useState(trips_notifications_enabled)
  const [followersNotifications, setFollowersNotifications] = useState(
    followers_notifications_enabled,
  )
  const loading = useSelector(NotificationsSelector.notificationLoading)
  const dispatch = useDispatch()

  const { translation } = useLanguageHelper()

  useEffect(() => {}, [
    likes_notifications_enabled,
    trips_notifications_enabled,
    followers_notifications_enabled,
  ])
  const handleChange = (notificationsData) => {
    dispatch(updateNotificationsSettings(notificationsData))
  }

  return (
    <View style={styles.container}>
      <KeyboardAwareScrollView>
        <Heading5 style={styles.title}>GENERAL</Heading5>
        <SwitchItem
          title={translation("SETTINGS.LIKES")}
          value={likesNotifications}
          onValueChange={() => {
            setLikesNotifications(!likesNotifications)
            handleChange({
              likes_notifications_enabled: !likes_notifications_enabled,
              trips_notifications_enabled: trips_notifications_enabled,
              followers_notifications_enabled: followers_notifications_enabled,
            })
          }}
        />
        <SwitchItem
          title={translation("SETTINGS.NEW_TRIP_ADDED")}
          value={tripsNotifications}
          onValueChange={() => {
            setTripsNotifications(!tripsNotifications)
            handleChange({
              likes_notifications_enabled: likes_notifications_enabled,
              trips_notifications_enabled: !trips_notifications_enabled,
              followers_notifications_enabled: followers_notifications_enabled,
            })
          }}
        />
        <SwitchItem
          title={translation("SETTINGS.NEW_FOLLOWERS")}
          value={followersNotifications}
          onValueChange={() => {
            setFollowersNotifications(!followersNotifications)
            handleChange({
              likes_notifications_enabled: likes_notifications_enabled,
              trips_notifications_enabled: trips_notifications_enabled,
              followers_notifications_enabled: !followers_notifications_enabled,
            })
          }}
        />
      </KeyboardAwareScrollView>
      <OverlaySpinner color={Theme.ui.appSecondaryColor} visible={loading} />
    </View>
  )
}
export default NotificationScreen
