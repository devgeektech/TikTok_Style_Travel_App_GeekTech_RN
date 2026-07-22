import React from "react"
import { StyleSheet } from "react-native"
import { CachedBackgroundImage } from "@components"

export const BackgroundImage = ({ ...rest }) => {
  const { children = null } = rest
  return (
    <CachedBackgroundImage style={styles.image} resizeMode={"cover"} {...rest}>
      {children}
    </CachedBackgroundImage>
  )
}
const styles = StyleSheet.create({
  image: {
    flex: 1,
  },
})
