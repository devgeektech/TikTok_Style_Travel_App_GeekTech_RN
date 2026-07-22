import React, { FC } from "react"
import { TouchableOpacity } from "react-native"
import { FollowersFollowingsStyles as styles } from "@styles/FollowersFollowingsStyles"
import { Label14Bold } from "@components/Text"
interface FollowButtonProps {
  onPress: (item: any) => void
  title?: string
}

const FollowButton: FC<FollowButtonProps> = ({ title = "+ follow", onPress }) => {
  return (
    <TouchableOpacity onPress={onPress} style={[styles.buttonStyle, styles.followButtonStyle]}>
      <Label14Bold style={styles.buttonTextStyle}>{title}</Label14Bold>
    </TouchableOpacity>
  )
}

export default FollowButton
