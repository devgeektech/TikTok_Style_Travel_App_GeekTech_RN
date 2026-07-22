import Theme from "./Theme"
import { getHeight, getSize, getWidth } from "./responsive"

import { Dimensions, Platform, StyleSheet } from "react-native"
const { height, width } = Dimensions.get("window")

export const ContentStyles = StyleSheet.create({
  screen: { flex: 1, width, height, backgroundColor: "black" },

  mainContent: {
    position: "absolute",
    top: Platform.OS == "ios" ? getHeight(4) : 0,
    width: "100%",
    zIndex: 100,
    minHeight: getHeight(10),
    flexDirection: "row",
    alignSelf: "center",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: getSize(10),
    paddingRight: 17,
  },

  spotText: { color: "white", fontSize: getSize(12), fontWeight: "400", textAlign: "center" },
  topContent: {
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
  },
  topIcons: { marginTop: 20, justifyContent: "center", alignItems: "center" },

  topBarTxt: {
    color: Theme.text.labelWhite,
    fontWeight: "700",
    flexDirection: "row",
    alignSelf: "center",
    textAlign: "center",
    maxWidth: "80%",
    minWidth: "80%",
  },

  backgroundVideo: {
    position: "absolute",
    bottom: 0,
    left: 0,
    top: 0,
    right: 0,
    width: width,
  },

  videoContent: {
    // position: "absolute",
    bottom: 0,
    top: 110,
    width: "95%",
    zIndex: 100,
    minHeight: getHeight(30),
    flexDirection: "row",
    alignSelf: "center",
    justifyContent: "space-between",
    marginBottom: getSize(Platform.OS === "ios" ? 0 : 15),
  },

  bottomBarContent: {
    flexDirection: "row",
    alignItems: "center",
    maxWidth: "60%",
    minHeight: 80,
    height: "auto",
    alignSelf: "flex-end",
    marginLeft: getSize(5),
    marginBottom: -20,
  },

  sideBarContent: {
    height: "80%",
    width: "auto",
    justifyContent: "space-between",
    alignItems: "center",
    alignSelf: "flex-end",
  },

  sideBarTxt: {
    color: Theme.text.labelWhite,
    textAlign: "center",
    fontSize: getSize(12.5),
    marginTop: getHeight(0.5),
  },

  sideBarView: {
    alignItems: "center",
    justifyContent: "flex-end",
    height: "100%",
  },

  bottomBarTxt: { color: Theme.text.labelWhite, marginLeft: getWidth(2) },

  avatar: { height: 50, width: 50, borderRadius: 25, overflow: "hidden" },
  followBorder: {
    borderWidth: 3,
    borderColor: Theme.brand.primaryLight,
    borderRadius: getSize(30),
    overflow: "hidden",
  },
  backgroundImg: {
    height: 40,
    width: 40,
    alignSelf: "center",
  },
  rectBtn: { flex: 1, justifyContent: "center", alignItems: "center" },
  loaderOverlay: { position: "absolute", bottom: 0, top: 0, left: 0, right: 0 },
  likeTxt: { color: "white", fontSize: 13, marginBottom: 5 },
  loader: {
    backgroundColor: Theme.ui.blurWhite2,
    zIndex: 1111,
  },
  followWrapper: {
    flexDirection: "column",
    justifyContent: "center",
    alignItems: "center",
  },
  sideBarButton: {
    marginTop: 17,
  },
  draggableIcon: {
    backgroundColor: Theme.custom.lightGrey,
    width: 60,
    height: 4,
  },
  wrapper: {
    backgroundColor: Theme.ui.transparentColor,
  },
  sheet: { backgroundColor: Theme.ui.inputBackground, borderRadius: 15 },
  reportSheet: { backgroundColor: Theme.ui.inputBackground, borderRadius: 36 },
  navBar: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginTop: 20,
  },
  leftContainer: {
    flex: 1,
    flexDirection: "row",
    justifyContent: "flex-start",
  },
  rightContainer: {
    flex: 1,
    flexDirection: "row",
    justifyContent: "flex-end",
    alignItems: "center",
    paddingRight: 16,
  },
  centerContainer: {
    flexDirection: "row",
    justifyContent: "center",
    paddingLeft: 15,
  },
  sheetTitle: {
    color: Theme.custom.black,
    alignSelf: "center",
  },
  deleteButton: {
    borderColor: Theme.custom.delete,
    borderRadius: 10,
    borderWidth: 1,
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    width: 208,
    height: 50,
    marginTop: 22,
    alignSelf: "center",
  },
  deleteVideoText: { color: Theme.custom.delete, marginLeft: 10, fontWeight: "500" },
  redCircle: {
    width: 10,
    height: 10,
    borderRadius: 5,
    position: "absolute",
    backgroundColor: Theme.custom.delete,
    bottom: 2,
    right: 7,
  },
  likesSheetNav: {
    backgroundColor: Theme.custom.black,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    height: 33,
  },
  likesSheetTitle: {
    color: Theme.custom.white,
    alignSelf: "center",
  },
  likersListContentStyle: { paddingTop: 17, paddingBottom: 10 },
  likersListItem: {
    width: Dimensions.get("window").width - 40,
    height: 35,
    alignSelf: "center",
    marginBottom: 23,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  userImage: {
    width: 35,
    height: 35,
    borderRadius: 17.5,
  },
  userName: { marginHorizontal: 15, color: Theme.custom.iconColor },
  userImageContainer: { flexDirection: "row", alignItems: "center" },
  listContainer: { flex: 1 },
  shareButtonContainer: { marginTop: 17 },
  reportDashIcon: {
    marginTop: 23,
  },
  reportTitle: {
    marginTop: 19,
    alignSelf: "center",
    color: Theme.custom.black,
  },
  reportsOptions: {
    paddingHorizontal: 25,
    marginTop: 23,
  },
  reasonTitle: { color: Theme.custom.black },
  reportDescription: { color: Theme.custom.black, marginTop: 20, lineHeight: 15 },
  reportsOptionsContainer: { marginTop: 10 },
  closeReport: {
    width: 271,
    height: 35,
    borderRadius: 5,
    justifyContent: "center",
    alignItems: "center",
    borderWidth: 1,
    borderColor: Theme.custom.black,
    alignSelf: "center",
  },
  closeText: {
    color: Theme.custom.black,
  },
  playButtonView: {
    position: "absolute",
    top: 0,
    bottom: 0,
    left: 0,
    right: 0,
    justifyContent: "center",
    alignItems: "center",
    zIndex: 5,
  },
  playButton: {
    marginTop: -50,
  },
  locationButton: {
    // marginHorizontal: 25,
    marginTop: 0,
  },
  topGradient: {
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    height: 150,
    zIndex: 10,
    paddingTop: 20,
  },
  bottomGradient: { position: "absolute", bottom: 0, left: 0, right: 0, height: 150, zIndex: 10 },
})
