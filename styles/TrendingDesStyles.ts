import Theme from "./Theme"
import { StyleSheet, Dimensions, Platform } from "react-native"
import { getHeight, getSize, getWidth } from "./responsive"

const { width } = Dimensions.get("window")
export const TrendingDesStyles = StyleSheet.create({
  rowContainer: {
    marginHorizontal: 12,
    flexDirection: "row",
  },

  rowButtonContainer: {
    height: 100,
    width: 100,
    borderRadius: 20,
    borderWidth: 1,
    zIndex: 1,
    borderColor: Theme.text.label,
  },
  cityNameContainer: { flex: 1, justifyContent: "flex-end", paddingBottom: 6 },
  cityName: { color: Theme.custom.white },
  animatedContainer: {
    height: 100,
    flex: 1,
    borderTopWidth: 1,
    borderRightWidth: 1,
    borderTopEndRadius: 20,
    borderBottomEndRadius: 20,
    overflow: "hidden",
    left: -16,
    borderBottomWidth: 1,
    borderColor: Theme.text.label,
  },
  expanedContainer: {
    flexDirection: "row",
    paddingLeft: 30,
    paddingRight: 8,
    height: "100%",
    overflow: "hidden",
    alignItems: "center",
    justifyContent: "space-between",
  },
  playTextImage: { width: 40, height: 20 },
  playIcon: { width: 40, height: 40 },
  moreTextView: { width: 60, height: 20 },
})
