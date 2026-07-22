import Theme from "./Theme"
import { StyleSheet } from "react-native"
import { Dimensions } from "react-native"

export const FollowersFollowingsStyles = StyleSheet.create({
  safeArea: { backgroundColor: Theme.ui.inputBackground, flex: 1 },
  layout: { flex: 1 },
  //header style start
  headerContainer: {
    width: "100%",
    height: 55,
  },
  navBar: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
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
  backButton: {
    padding: 3,
    justifyContent: "center",
    alignItems: "center",
    marginLeft: 13,
    marginTop: 13,
  },
  backIcon: {
    width: 30,
    height: 30,
    borderRadius: 15,
  },
  headerTitle: {
    color: Theme.custom.black,
    marginTop: 10,
  },
  tabBarStyle: {
    backgroundColor: Theme.ui.inputBackground,
    fontSize: 18,
    marginHorizontal: 20,
    elevation: 0,
  },
  tabStyle: {
    flexDirection: "row-reverse",
    justifyContent: "center",
    alignItems: "center",
  },
  searchContainer: {
    marginTop: 14,
    height: 45,
    marginBottom: 13,
  },
  searchInputStyle: { fontSize: 15 },
  searchContainerStyle: {
    height: 45,
    borderColor: Theme.ui.inputBorderColor,
    borderRadius: 6,
    marginHorizontal: 10,
    alignSelf: "center",
    width: Dimensions.get("window").width - 40,
  },
  activeTextStyle: {
    color: Theme.custom.black,
  },
  inActiveTextStyle: {
    color: Theme.custom.customGrey,
  },
  //header style end
  body: { flex: 1 },
  listIem: {
    width: Dimensions.get("window").width - 40,
    height: 55,
    alignSelf: "center",
    marginBottom: 17,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  userImageContainer: { flexDirection: "row", alignItems: "center" },
  userImage: {
    width: 54,
    height: 54,
    borderRadius: 27,
  },
  profileBorder: {
    borderWidth: 2.5,
    borderColor: Theme.ui.inputBorderColor,
  },
  contentContainerStyle: { paddingBottom: 10 },
  userName: { marginHorizontal: 15, color: Theme.custom.black },
  buttonStyle: {
    width: 75,
    height: 27,
    borderRadius: 5,
    borderColor: Theme.ui.inputBorderColor,
    borderWidth: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  followButtonStyle: {
    backgroundColor: Theme.ui.inputBorderColor,
  },
  unFollowButtonStyle: {
    backgroundColor: Theme.custom.unFollowBackground,
  },
  buttonTextStyle: {
    color: Theme.custom.black,
  },
})
