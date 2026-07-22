import React from "react"
import { useDispatch, useSelector } from "react-redux"
import { TouchableOpacity, View, StyleSheet } from "react-native"

import { AppImage, AppIcon } from "@components"
import { UserNotificationsStyle } from "@styles/UserNotificationsStyle"
import Theme from "@styles/Theme"
import { followUnFollowUser } from "@redux/user/UserActions"
import { followedByMe } from "@helpers/common"

import { UserSelector } from "@redux/user/UserSelector"

interface IProps {
  thumbnail: string
  user_id: number
}

const FollowThumbnail = ({ thumbnail, user_id }: IProps) => {
  const myFollowings = useSelector(UserSelector.currentUserFollowings)
  const dispatch = useDispatch()

  if (user_id) {
    return (
      <View style={styles.container}>
        <AppImage
          source={{ uri: thumbnail || "" }}
          style={[
            UserNotificationsStyle.followThumbnail,
            followedByMe(myFollowings, user_id) ? UserNotificationsStyle.followStyle : {},
          ]}
        />
        {!followedByMe(myFollowings, user_id) ? (
          <TouchableOpacity
            activeOpacity={0.8}
            onPress={() => {
              dispatch(followUnFollowUser({ following: user_id, searched_user_id: user_id }))
            }}
            style={UserNotificationsStyle.followBtn}
          >
            <AppIcon
              icon={{
                name: "ad/plus",
                color: Theme.brand.primary,
                size: 16,
              }}
            />
          </TouchableOpacity>
        ) : (
          <></>
        )}
      </View>
    )
  }

  return <View></View>
}

const styles = StyleSheet.create({
  container: {
    justifyContent: "center",
    alignItems: "center",
    marginRight: 10,
  },
})

export default FollowThumbnail
