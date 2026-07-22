import { AppImage, Label13Light, Label15Bold, Label15Light } from "@components"
import React from "react"
import { TouchableOpacity, View } from "react-native"
import { UserNotificationsStyle } from "@styles/UserNotificationsStyle"
import { formatDate } from "@helpers/common"
import { NOTIFICATION_TYPE } from "@helpers/constant"
import FollowThumbnail from "./FollowThumbnail"
import { useLanguageHelper } from "@helpers/LanguageHelper"

interface IUser {
  notificationType: string
  followings: any
  User: any
  created_at: string
  isOpen: boolean
  notification_id: any
  album: any
  post_id: any
}

interface IPropTypes {
  onPress: () => void
  item: IUser
}

const ListItem = (props: IPropTypes) => {
  const { onPress, item } = props

  const { translation } = useLanguageHelper()

  const getMessage = () => {
    if (item.notificationType === NOTIFICATION_TYPE.LIKED) {
      return translation("NOTIFICATIONS.LIKES")
    } else if (item.notificationType === NOTIFICATION_TYPE.FOLLOW) {
      return translation("NOTIFICATIONS.FOLLOW")
    } else if (item.notificationType === NOTIFICATION_TYPE.NEW_TRIP) {
      return translation("NOTIFICATIONS.NEW_TRIP")
    }

    return ""
  }
  const getName = () => {
    if (!!item.User?.username) {
      return item.User.username
    } else {
      return ""
    }
  }

  const getTripName = () => {
    if (item.notificationType === NOTIFICATION_TYPE.NEW_TRIP) {
      return ` "${item?.trip?.name}"` || ""
    }

    return ""
  }

  const getThumbnail = () => {
    if (item.notificationType === NOTIFICATION_TYPE.LIKED) {
      let post = item?.album?.posts?.filter((p) => p.post_id === item.post_id)[0] || {}
      return post?.thumbnail_url || ""
    } else if (item.notificationType === NOTIFICATION_TYPE.FOLLOW) {
      return item?.User?.thumbnail || ""
    } else if (item.notificationType === NOTIFICATION_TYPE.NEW_TRIP) {
      console.log(item)
      return item?.thumbnail || ""
    }

    return ""
  }

  return (
    <TouchableOpacity
      activeOpacity={0.8}
      style={[
        UserNotificationsStyle.listItem,
        !item?.isOpen && UserNotificationsStyle.listItemUnred,
      ]}
      onPress={onPress}
    >
      {item.notificationType === NOTIFICATION_TYPE.LIKED ||
      item.notificationType === NOTIFICATION_TYPE.NEW_TRIP ? (
        <AppImage source={{ uri: getThumbnail() }} style={UserNotificationsStyle.likedThumbnail} />
      ) : (
        item.User && <FollowThumbnail thumbnail={getThumbnail()} user_id={item.User.user_id} />
      )}
      <View style={UserNotificationsStyle.listItemLeft}>
        <Label15Bold style={UserNotificationsStyle.userName}>
          {getName()}{" "}
          <Label15Light style={UserNotificationsStyle.listText}>{getMessage()}</Label15Light>
          {getTripName()}
        </Label15Bold>
      </View>
      <Label13Light style={UserNotificationsStyle.dayHourText}>
        {formatDate(item.created_at)}
      </Label13Light>
    </TouchableOpacity>
  )
}

export default ListItem
