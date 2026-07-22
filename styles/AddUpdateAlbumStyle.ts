import { StyleSheet, Dimensions } from "react-native"
import { getHeight, getSize } from "./responsive"
import Theme from "./Theme"

export const AddUpdateAlbumStyle = StyleSheet.create({
  wrapper: {
    flex: 1,
    backgroundColor: Theme.ui.grey5,
  },
  safeArea: {
    flex: 1,
  },
  header: {
    flexDirection: "row",
    backgroundColor: Theme.custom.black,
    borderTopRightRadius: getSize(10),
    borderTopLeftRadius: getSize(10),
    height: getSize(77),
    alignItems: 'center',
    justifyContent: 'center'
  },
  headerShadow: {
    shadowColor: "rgba(0, 0, 0, 0.9)",
    shadowOffset: {
      width: 0,
      height: 7,
    },
    shadowOpacity: 0.3,
    elevation: 2,
    zIndex: 1,
  },
  updateAlbumHeader2: {
    height: getSize(89),
    backgroundColor: Theme.ui.grey5,
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: getSize(15),
    justifyContent: "space-between",
  },
  cancelTextBtn: {
    position: 'absolute',
    left: 20,
  },
  cancelText: {
    color: Theme.custom.white,
  },
  headerTitle: {
    color: Theme.custom.white,
    textAlign: "center",
    textTransform: "uppercase",
  },
  flex6: {
    width: getSize(60),
  },
  bodyWrapper: {
    backgroundColor: Theme.ui.grey4,
    flex: 1,
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
  },
  btnContainer: {
    flex: 1,
    height: getHeight("80%"),
    justifyContent: "center",
    alignItems: "center",
  },
  btnTextStyle: {
    color: Theme.custom.white,
    textAlign: "center",
    textTransform: "uppercase",
  },
  addToAlbumBackBtn: {
    flexDirection: "row",
    justifyContent: "flex-start",
    alignItems: "center",
  },
  addToAlbumBackBtnText: {
    color: Theme.custom.white,
    fontWeight: "400",
    fontSize: getSize(15),
    marginLeft: getSize(5),
  },
  addToAlbumText: {
    color: Theme.custom.white,
    width: getSize(122),
    textAlign: "center",
    textTransform: "uppercase",
  },
  equalWidth: {
    width: getSize(70),
  },
  addToAlbumlist: {
    flex: 1,
    paddingHorizontal: getSize(10),
  },

  albumCardBtn: {
    width: Dimensions.get("window").width / 2 - 5,
    flex: 1,
    margin: 1,
    height: 200,
    overflow: "hidden",
    justifyContent: "center",
    alignItems: "center",
    borderRadius: 20,
  },
  albumCoverImg: {
    borderRadius: 20,
    width: Dimensions.get("window").width / 2 - 5,
    height: 200,
    justifyContent: "center",
    alignItems: "center",
  },
  albumTitle: {
    position: "absolute",
    alignSelf: "center",
    color: Theme.custom.white,
    textTransform: "capitalize",
    textAlign: "center",
    maxWidth: getSize(220),
    backgroundColor: Theme.ui.profileBackgroundIconColor,
    paddingHorizontal: getSize(25),
    paddingVertical: getSize(13),
    borderRadius: getSize(20),
    overflow: "hidden",
  },
  columnWrapperStyle: {
    flex: 1,
    marginBottom: 7,
    justifyContent: "space-between",
  },
  contentContainerStyle: { paddingVertical: 10 },
  textBackground: {
    backgroundColor: "rgba(0, 0, 0, 0.5)",
    borderRadius: 14,
    paddingHorizontal: 6,
    paddingVertical: 3,
    justifyContent: "center",
    alignItems: "center",
    width: "auto",
    marginHorizontal: 12,
  },
  nameStyle: { color: Theme.custom.white, textAlign: "center" },
  itemInvisible: { backgroundColor: "transparent" },
})
