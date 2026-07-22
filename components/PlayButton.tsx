import React, { FC } from "react"
import { AppIcon } from "@components"
import Theme from "@styles/Theme"
import { TouchableOpacity, StyleSheet, ViewStyle } from "react-native"
interface PlayButtonProps {
  onPress: () => void
  style?: ViewStyle
  size?: Number
}

export const PlayButton: FC<PlayButtonProps> = ({ onPress, style, size = 30 }) => {
  return (
    <TouchableOpacity onPress={() => onPress()} style={[styles.button, style]} activeOpacity={0.5}>
      <AppIcon
        icon={{
          name: "fa/play",
          color: Theme.ui.backgroundWhite,
          size: size,
        }}
      />
    </TouchableOpacity>
  )
}

const styles = StyleSheet.create({
  button: {
    backgroundColor: "rgba(53, 50, 50, 0.5)",
    justifyContent: "center",
    alignItems: "center",
    borderRadius: 30,
    width: 60,
    height: 60,
  },
})
