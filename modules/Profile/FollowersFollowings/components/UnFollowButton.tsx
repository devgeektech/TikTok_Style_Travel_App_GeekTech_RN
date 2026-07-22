import React, { FC } from "react"
import { TouchableOpacity } from "react-native"
import { FollowersFollowingsStyles as styles } from "@styles/FollowersFollowingsStyles"
import { Label14 } from "@components/Text"
interface UnFollowButtonProps {
  onPress: (item: any) => void
  title?: string
}

const UnFollowButton: FC<UnFollowButtonProps> = ({ title = "Unfollow", onPress }) => {
  return (
    <TouchableOpacity onPress={onPress} style={[styles.buttonStyle, styles.unFollowButtonStyle]}>
      <Label14 style={styles.buttonTextStyle}>{title}</Label14>
    </TouchableOpacity>
  )
}

export default UnFollowButton
