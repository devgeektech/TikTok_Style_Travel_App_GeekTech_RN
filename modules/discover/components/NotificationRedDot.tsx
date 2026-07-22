import React, { useEffect, useState } from "react"
import { useSelector } from "react-redux"
import { View } from "react-native"

import { DiscoverStyles as styles } from "@styles/DiscoverStyles"
import { NotificationsSelector } from "@redux/notifications/NotificationsSelector"

const NotificationRedDot = () => {
  const [showDot, setDotState] = useState(false)
  const notificationList = useSelector(NotificationsSelector.notificationList)

  useEffect(() => {
    const notifications =
      notificationList?.length && notificationList?.filter((notification) => !notification.isOpen)

    if (notifications?.length) {
      setDotState(true)
    } else {
      setDotState(false)
    }
  }, [notificationList, setDotState])

  if (showDot) return <View style={styles.heartRedDot} />
  else return <></>
}

export default NotificationRedDot
