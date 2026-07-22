import React from "react"
import { TouchableOpacity, StyleSheet } from "react-native"
import { CachedImage } from "@components"
interface BackButtonProps {
  onPress: () => void
  style?: any
}
export const BackButton = ({ onPress, style = {} }: BackButtonProps) => {
  return (
    <TouchableOpacity style={{ ...styles.button, ...style }} onPress={onPress}>
      <CachedImage source={require("@assets/images/back.png")} style={styles.image} />
    </TouchableOpacity>
  )
}

const styles = StyleSheet.create({
  button: {
    justifyContent: "center",
    alignItems: "center",
    width: 31,
    height: 29,
    marginLeft: 15,
    marginRight: 10,
    alignSelf: "center",
    marginTop: 4,
  },
  image: {
    width: "100%",
    height: "100%",
  },
})
