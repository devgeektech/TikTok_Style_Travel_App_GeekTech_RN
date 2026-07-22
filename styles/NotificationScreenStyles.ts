import Theme from "./Theme"
import { getHeight, getSize, getWidth } from "./responsive"

import { Dimensions, Platform, StyleSheet } from "react-native"
const { width } = Dimensions.get("window")

export const styles = StyleSheet.create({
  container: {
    padding: 20,
    flex: 1,
    backgroundColor: Theme.ui.backgroundWhite,
  },
  title: {
    color: Theme.ui.iconColor,
    fontSize: getSize(13),
    fontWeight: "900",
    marginBottom: 10,
  },
  switchContainer: {
    width: "100%",
    height: 60,
    justifyContent: "space-between",
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 10,
    borderBottomColor: "#D0D1D3",
    borderBottomWidth: 1,
  },
  switchItemTitle: {
    fontSize: getSize(15),
    fontWeight: "400",
    color: "#161722",
  },
})
