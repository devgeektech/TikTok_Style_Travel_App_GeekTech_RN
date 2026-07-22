import React from "react"
import { TouchableOpacity, ViewStyle } from "react-native"

import { AppIcon } from "@components"
import { ProfileStyle } from "@styles/profile"
import Theme from "@styles/Theme"

interface IPropTypes {
  isCurrentUser: boolean
  followedByMe: boolean
  onPress: () => void
  hideUnFollow?: boolean
  style?: ViewStyle
}

const FollowUnfollowBtn = (props: IPropTypes) => {
  const { isCurrentUser, followedByMe, onPress, hideUnFollow, style } = props

  const RenderFollowBtn = ({ onPress = () => {} }) => {
    if (!isCurrentUser && followedByMe && !hideUnFollow) {
      return (
        <TouchableOpacity
          activeOpacity={0.9}
          onPress={() => onPress()}
          style={[ProfileStyle.contentViewPlusIcon, { backgroundColor: Theme.brand.primary }]}
        >
          <AppIcon
            icon={{
              name: "ad/minus",
              color: Theme.ui.backgroundWhite,
              size: 16,
            }}
          />
        </TouchableOpacity>
      )
    } else if (!isCurrentUser && !followedByMe) {
      return (
        <TouchableOpacity
          activeOpacity={0.9}
          onPress={() => onPress()}
          style={{ ...ProfileStyle.contentViewPlusIcon, ...style }}
        >
          <AppIcon
            icon={{
              name: "ad/plus",
              color: Theme.ui.inputBorderColor,
              size: 16,
            }}
          />
        </TouchableOpacity>
      )
    }

    return <></>
  }

  return <RenderFollowBtn onPress={onPress} />
}

export default FollowUnfollowBtn
