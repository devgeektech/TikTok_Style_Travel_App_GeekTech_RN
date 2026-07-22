import React, { FC } from "react"
import { Dimensions, StyleSheet, View } from "react-native"
import Video from "react-native-video"
interface BackgroundVideoProps {
  source: any
}

const { height } = Dimensions.get("window")
export const BackgroundVideo: FC<BackgroundVideoProps> = ({ source }) => {
  return (
    <Video
      source={source}
      style={styles.backgroundVideo}
      muted={true}
      repeat={true}
      resizeMode={"cover"}
      rate={1.0}
      ignoreSilentSwitch={"obey"}
    />
  )
}

const styles = StyleSheet.create({
  backgroundVideo: {
    // height: height,
    position: "absolute",
    top: 0,
    left: 0,
    alignItems: "stretch",
    bottom: 0,
    right: 0,
    zIndex: -1,
  },
})
