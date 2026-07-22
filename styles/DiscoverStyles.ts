import Theme from "./Theme"
import { StyleSheet, Dimensions } from "react-native"
const { width } = Dimensions.get("window")

export const DiscoverStyles = StyleSheet.create({
  safeArea: { backgroundColor: Theme.ui.inputBackground, flex: 1 },

  //header styles start
  headerContainer: {
    width: "100%",
    height: "auto",
    zIndex: 2,
  },
  navBar: {
    flexDirection: "row",
    justifyContent: "space-between",
    zIndex: 0,
  },
  leftContainer: {
    flex: 1,
    flexDirection: "row",
    justifyContent: "flex-start",
  },
  rightContainer: {
    flex: 1,
    flexDirection: "column",
    alignItems: "flex-end",
  },
  appLogo: {
    width: 200,
    height: 100,
    alignSelf: "center",
    marginLeft: 23,
    marginTop: -10,
  },
  heartLogo: { width: 26, height: 24, marginRight: 25, marginTop: 15 },
  searchContainer: {
    marginHorizontal: 5,
    justifyContent: "center",
    alignItems: "center",
    marginTop: -10,
    height: "auto",
    zIndex: 5,
  },
  inputContainerStyle: {
    borderColor: Theme.ui.inputBorderColor,
    borderRadius: 30,
    marginHorizontal: 10,
    width: "95%",
    height: 50,
    zIndex: 5,
  },
  locationInput: { borderWidth: 0, height: 50, paddingHorizontal: 2, zIndex: 2 },
  suggestionsList: {
    width: "95%",
    alignSelf: "center",
    top: 50,
    position: "absolute",
    zIndex: 2,
  },
  searchInput: {
    marginTop: 5,
    height: 40,
    borderWidth: 0,
    borderRadius: 20,
    marginRight: 5,
  },
  locationDescription: {
    fontWeight: "bold",
  },
  row: { zIndex: 2 },
  //header style end
  //discover reel style start
  discoverReelContainer: {
    width: "100%",
    height: "auto",
    marginTop: 20,
  },
  containerHeading: {
    textTransform: "uppercase",
    marginLeft: 15,
    marginBottom: 12,
  },
  discoverItemContainer: {
    width: 139,
    height: 256,
    marginHorizontal: 7,
  },
  discoverItem: {
    width: "100%",
    height: 235,
  },
  flatListContainer: {
    paddingBottom: 10,
    paddingHorizontal: 7,
  },
  itemImage: {
    width: "100%",
    height: "100%",
    alignItems: "center",
  },
  itemImageStyle: { borderRadius: 20 },
  playButton: { marginTop: 60 },
  itemTextContainer: {
    backgroundColor: "rgba(53, 50, 50, 0.5)",
    justifyContent: "center",
    alignItems: "center",
    paddingVertical: 5,
    paddingHorizontal: 7,
    position: "absolute",
    bottom: 0,
    left: 0,
    right: 0,
    minHeight: 65,
    borderBottomRightRadius: 20,
    borderBottomLeftRadius: 20,
  },
  discoverItemTitle: {
    color: Theme.custom.white,
    maxWidth: "95%",
  },
  infoButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: Theme.custom.black,
    justifyContent: "center",
    alignItems: "center",
    position: "absolute",
    bottom: -22,
    zIndex: 5,
    overflow: "hidden",
  },
  infoIcon: { width: 46, height: 46 },
  //discover reel style end
  //community reel style start
  communityContainer: {
    height: 170,
    backgroundColor: Theme.custom.black,
  },
  communityTitle: {
    color: Theme.custom.white,
    textTransform: "uppercase",
    marginLeft: 15,
    marginBottom: 8,
    marginTop: 10,
  },
  communityItem: {
    width: 90,
    height: "100%",
    alignItems: "center",
    marginHorizontal: 12,
  },
  communityImage: {
    width: 90,
    height: 90,
  },
  communityImageStyle: { borderRadius: 45 },
  addButton: {
    position: "absolute",
    bottom: -15,
    // paddingLeft: 3,
    alignSelf: "center",
    zIndex: 2,
  },
  addIcon: { width: 30, height: 30, borderRadius: 15 },
  communityName: { marginBottom: 4, color: Theme.custom.white, marginTop: 12, marginHorizontal: 2 },
  //community reel style end
  //trending now reel style start
  trendingNowReelContainer: {
    width: "100%",
    height: "auto",
    marginTop: 20,
  },
  trendingTitle: {
    textTransform: "uppercase",
    marginLeft: 12,
    marginBottom: 12,
    color: Theme.custom.black,
  },
  activityTitle: {
    textTransform: "uppercase",
    marginTop: 10,
    marginLeft: 12,
    marginBottom: 12,
    color: Theme.custom.white,
  },
  trendingItemContainer: {
    width: 192,
    height: 216,
    marginHorizontal: 7,
    alignItems: "center",
  },
  trendingPlayButton: { marginTop: 31 },
  trendingItemTitleContainer: {
    maxWidth: 170,
    maxHeight: 80,
    minWidth: 163,
    minHeight: 63,
    height: "auto",
    width: "auto",
    backgroundColor: "rgba(53, 50, 50, 0.5)",
    justifyContent: "center",
    alignItems: "center",
    marginTop: 70,
    paddingHorizontal: 2,
    borderTopRightRadius: 20,
    borderBottomLeftRadius: 20,
    borderWidth: 1,
    borderColor: Theme.brand.primary,
  },
  trendingItemText: {
    color: Theme.custom.white,
    textTransform: "uppercase",
    textAlign: "center",
  },
  heartRedDot: {
    width: 8,
    height: 8,
    backgroundColor: Theme.ui.red,
    borderRadius: 10,
    position: "absolute",
    right: 28,
    bottom: 0.5,
  },
  borderStyle: {
    borderWidth: 2.5,
    borderColor: Theme.ui.inputBorderColor,
  },
})
