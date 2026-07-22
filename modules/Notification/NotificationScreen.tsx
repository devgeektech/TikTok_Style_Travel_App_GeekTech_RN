import React, { useEffect } from "react"
import { TouchableOpacity, View } from "react-native"
import { SafeAreaView } from "react-native-safe-area-context"
import { useSelector, useDispatch } from "react-redux"
import { AppImage, Heading4, List } from "@components"
import ListItem from "./components/ListItem"
import NavigationService from "@navigation/NavigationService"
import { Label17Bold } from "@components/Text"
import { UserNotificationsStyle } from "@styles/UserNotificationsStyle"
import OverlaySpinner from "react-native-loading-spinner-overlay"
import { UserSelector } from "@redux/user/UserSelector"
import { searchUser } from "@redux/user/UserActions"
import Theme from "@styles/Theme"
import { NotificationsSelector } from "@redux/notifications/NotificationsSelector"
import {
  setNotificationOpenned,
  openNotificationPost,
} from "@redux/notifications/NotificationActions"
import { useNavigation } from "@react-navigation/native"
import { NOTIFICATION_TYPE } from "@helpers/constant"
import { useLanguageHelper } from "@helpers/LanguageHelper"
import { getTrip } from "@redux/trips/TripsActions"

const NotificationScreen = (props) => {
  const notificationList = useSelector(NotificationsSelector.notificationList)
  const searchLoading = useSelector(UserSelector.searchLoading)
  const loading = useSelector(UserSelector.loading)
  const dispatch = useDispatch()
  const navigation = useNavigation()
  const { translation } = useLanguageHelper()

  useEffect(
    () =>
      navigation.addListener("beforeRemove", () => {
        setNotificationRead()
      }),
    [navigation],
  )

  const onBack = () => {
    setNotificationRead()
    NavigationService.goBack()
  }

  const setNotificationRead = () => {
    if (!notificationList?.length) {
      return
    }

    notificationList?.map((item) => {
      if (!item?.isOpen) dispatch(setNotificationOpenned(item?.notification_id))
    })
  }

  return (
    <SafeAreaView style={{ flex: 1 }}>
      <View style={UserNotificationsStyle.header}>
        <TouchableOpacity
          activeOpacity={0.8}
          onPress={onBack}
          style={UserNotificationsStyle.backBtn}
        >
          <AppImage
            source={require("@assets/images/back_1.png")}
            style={UserNotificationsStyle.backImage}
          />
        </TouchableOpacity>
        <Heading4 style={UserNotificationsStyle.title}>
          {translation("NOTIFICATIONS.TITLE")}
        </Heading4>
        <AppImage
          source={require("@assets/images/header_transparent.png")}
          style={UserNotificationsStyle.headerHeartImage}
        />
      </View>
      {notificationList?.length ? (
        <List
          data={notificationList}
          keyExtractor={(item, index) => index.toString()}
          renderItem={({ item, index }) => (
            <ListItem
              onPress={() => {
                let userName = item.User.username
                if (!item?.isOpen) {
                  dispatch(setNotificationOpenned(item?.notification_id))
                }
                if (item.notificationType === NOTIFICATION_TYPE.LIKED) {
                  dispatch(openNotificationPost(item))
                } else if (item.notificationType === NOTIFICATION_TYPE.FOLLOW) {
                  dispatch(searchUser(userName))
                } else if (item.notificationType === NOTIFICATION_TYPE.NEW_TRIP) {
                  dispatch(getTrip({ trip_id: item?.trip_id, shouldNavigate: true }))
                }
              }}
              item={item}
            />
          )}
        />
      ) : (
        <View style={UserNotificationsStyle.noContent}>
          <Label17Bold style={UserNotificationsStyle.noContentText}>No Notifications</Label17Bold>
        </View>
      )}
      <OverlaySpinner color={Theme.ui.appSecondaryColor} visible={searchLoading || loading} />
    </SafeAreaView>
  )
}

export default NotificationScreen
