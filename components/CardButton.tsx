import theme from "@styles/Theme"
import React from "react"
import { View, StyleSheet } from "react-native"
import { CachedImage } from "@components"

export const CardButton = ({ ...rest }) => {
  const { source = "", onPress = () => null } = rest
  return (
    <View style={styles.container} onTouchEnd={onPress}>
      <CachedImage style={styles.image} resizeMode={"contain"} source={source} />
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: theme.ui.backgroundWhite,
    width: 60,
    height: 60,
    borderRadius: 10,
    justifyContent: "center",
    alignItems: "center",
    shadowColor: "#000",
    shadowOffset: { width: 1, height: 2 },
    shadowOpacity: 0.5,
    shadowRadius: 2,
    elevation: 2,
  },
  image: {
    height: "60%",
    width: "60%",
  },
})
