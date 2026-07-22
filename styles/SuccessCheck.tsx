import Theme from "./Theme"
import { getHeight } from "./responsive"

import { StyleSheet } from "react-native"

export const successCheckStyles = StyleSheet.create({
  icon: { marginBottom: getHeight(20) },
  iconContainer: {
    backgroundColor: Theme.ui.blurWhite,
    height: "100%",
    position: "absolute",
    width: "100%",
    justifyContent: "center",
    alignItems: "center",
  },
})
