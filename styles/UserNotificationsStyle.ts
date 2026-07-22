import { Platform, StyleSheet } from "react-native"
import Theme from "./Theme"

const iconElvation =
  Platform.OS === "ios"
    ? {
        shadowColor: Theme.ui.plusIconShadowColor,
        shadowOffset: { width: 1, height: 5 },
        shadowOpacity: 0.5,
        shadowRadius: 2,
      }
    : {
        elevation: 5,
      }

export const UserNotificationsStyle = StyleSheet.create({
  wrapper: {
    flex: 1,
  },
  header: {
    backgroundColor: Theme.custom.black,
    width: "100%",
    height: 45,
    flexDirection: "row",
    alignItems: "center",
    marginTop: 25,
  },
  backBtn: {
    height: 45,
    width: 40,
    justifyContent: "center",
    alignItems: "center",
  },
  backImage: { height: 20, width: 10 },
  headerHeartImage: {
    width: 29,
    height: 30,
    marginLeft: 8,
  },
  title: {
    textTransform: "uppercase",
    color: Theme.custom.white,
  },
  listItem: {
    flexDirection: "row",
    justifyContent: "space-between",
    paddingHorizontal: 10,
    height: 90,
    alignItems: "center",
    marginTop: 10,
  },
  listItemUnred: {
    backgroundColor: Theme.ui.lightGreen2,
  },
  listItemLeft: {
    flexDirection: "row",
    alignItems: "center",
    width: "60%",
    flexWrap: "wrap",
  },
  userName: {
    color: Theme.custom.black,
    marginRight: 10,
    lineHeight: 22,
  },
  listText: {
    color: Theme.custom.black,
  },
  likedThumbnail: {
    width: 53,
    height: 55,
    borderRadius: 10,
    marginRight: 10,
  },
  followThumbnail: {
    width: 53,
    height: 55,
    borderRadius: 30,
  },
  followStyle: {
    borderWidth: 2,
    borderColor: Theme.brand.primary,
  },
  followBtn: {
    position: "absolute",
    backgroundColor: Theme.ui.backgroundWhite,
    borderRadius: 10.5,
    width: 21,
    height: 21,
    justifyContent: "center",
    alignItems: "center",
    zIndex: 5,
    borderWidth: 1,
    borderColor: Theme.brand.primary,
    bottom: -12,
    left: 18,
    ...iconElvation,
  },
  dayHourText: {
    color: Theme.custom.black,
    marginRight: 20,
  },
  noContent: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  noContentText: {
    color: Theme.custom.black,
  },
})
