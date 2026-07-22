import React, { useState } from "react"
import { View, StyleSheet, ViewStyle } from "react-native"
import { Label14 } from "@components"
import { ContentStyles } from "@styles/Content"
import { TouchableOpacity } from "react-native-gesture-handler"
import ReadMore from "react-native-read-more-text"
interface Props {
  text: string
  containerStyle?: ViewStyle
  targetLines?: number
}

const VideoDescription = (props: Props) => {
  const [loaded, setLoaded] = useState(false)

  const _renderTruncatedFooter = (handlePress) => {
    if (loaded) {
      return (
        <TouchableOpacity onPress={handlePress} activeOpacity={0.7}>
          <Label14 style={styles.txtStyle}>Read more</Label14>
        </TouchableOpacity>
      )
    } else {
      return null
    }
  }

  const _renderRevealedFooter = (handlePress) => {
    if (loaded) {
      return (
        <TouchableOpacity onPress={handlePress} activeOpacity={0.7}>
          <Label14 style={styles.txtStyle}>Show less</Label14>
        </TouchableOpacity>
      )
    } else {
      return null
    }
  }

  const _handleTextReady = () => {
    setLoaded(true)
  }

  return (
    <View style={ContentStyles.bottomBarTxt}>
      <ReadMore
        numberOfLines={props.targetLines || 3}
        renderTruncatedFooter={_renderTruncatedFooter}
        renderRevealedFooter={_renderRevealedFooter}
        onReady={_handleTextReady}
      >
        <Label14
          numberOfLines={props.targetLines || 3}
          style={[styles.txtStyle, ContentStyles.bottomBarTxt]}
        >
          {props.text || ""}
        </Label14>
      </ReadMore>
    </View>
  )
}

const styles = StyleSheet.create({
  txtStyle: {
    color: "white",
  },
})
export default VideoDescription
