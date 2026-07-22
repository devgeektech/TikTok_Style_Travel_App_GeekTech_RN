import React from "react"
import { View, StyleSheet } from "react-native"
import FastImage from "react-native-fast-image"

export const CachedBackgroundImage = ({ children, style, imageStyle, ...props }) => {
  return (
    <View style={style}>
      <FastImage
        {...props}
        style={[
          StyleSheet.absoluteFill,
          {
            flex: 1,
          },
          imageStyle,
        ]}
      />
      {children}
    </View>
  )
}
