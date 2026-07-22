import Theme from "./Theme"
import { getHeight, getSize, getWidth } from "./responsive"

import { StyleSheet, Dimensions } from "react-native"

const { width } = Dimensions.get("window")

export const settingsStyles = StyleSheet.create({
  Container: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginTop: getHeight(2),
  },
  divider: {
    width: "100%",
    backgroundColor: Theme.ui.divider,
    height: getHeight(0.1),
    marginVertical: getHeight(2),
  },
  title: {
    color: Theme.ui.iconColor,
    fontSize: getSize(13),
    fontWeight: "bold",
  },
  capitalText: {
    textTransform: "uppercase",
  },
  mainContainer: { marginTop: 10 },
  subTitle: {
    flex: 1,
    marginLeft: 10,
    color: Theme.ui.subTitleColor,
    // fontSize: getSize(15),
    fontWeight: "400",
  },
  settingConatiner: {
    padding: 20,
    flex: 1,
    backgroundColor: Theme.ui.backgroundWhite,
  },
  txt: {
    color: Theme.ui.subTitleColor,
    marginTop: getHeight(2),
    marginBottom: getHeight(1),
    marginLeft: getWidth(4),
  },
  buttn: {
    padding: getHeight(2),
    marginTop: getHeight(5),
  },
  btnText: {
    fontWeight: "700",
    fontSize: 18,
  },
  inputContianer: {
    borderRadius: 5,
    shadowColor: Theme.ui.cardShadow,
    shadowOffset: { width: 1, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 2,
    elevation: 8,
    borderColor: Theme.ui.inputBorderSecondary,
    height: 37,
  },
  overlay: { backgroundColor: "white", borderWidth: 1, borderColor: "grey", zIndex: 5 },
  input: {
    height: "100%",
    minHeight: getSize(37),
    width: "90%",
    paddingHorizontal: getWidth(4),
    color: Theme.text.title,
  },
  parent: { flex: 1, backgroundColor: Theme.ui.backgroundWhite, padding: getHeight(2) },
  manageContainer: { flex: 1, backgroundColor: Theme.ui.backgroundWhite, padding: 20 },
  listDot: { color: Theme.ui.subTitleColor, fontWeight: "bold", fontSize: 20 },
  listDotText: {
    flex: 1,
    paddingLeft: getWidth(3),
    fontSize: 16,
    fontWeight: "400",
    color: Theme.ui.subTitleColor,
  },
  deleteAccTitle: {
    fontSize: 17,
    fontWeight: "700",
    color: Theme.ui.secondaryCta,
    textAlign: "center",
    marginVertical: getHeight(3),
  },
  dotTxtContainer: { flexDirection: "row", marginLeft: getWidth(5) },

  deleteAccContainer: { flex: 1, backgroundColor: Theme.ui.backgroundWhite, padding: 20 },

  deleteAccBtn: {
    backgroundColor: Theme.ui.secondaryButtonColor,
    padding: getHeight(2),
    marginTop: getHeight(5),
  },
  deleteAccTxt: {
    fontSize: 18,
    fontWeight: "700",
    color: Theme.ui.backgroundWhite,
    textAlign: "center",
  },
  personalDataBtn: { marginTop: getHeight(8) },
  inputNTitleContainer: { marginHorizontal: getWidth(2) },
  bottomBorder: {
    borderBottomWidth: 1,
    borderBottomColor: "#D0D1D3",
  },
  languageListItem: {
    paddingVertical: 18,
    paddingHorizontal: 8,
    flexDirection: "row",
    justifyContent: "space-between",
  },
  languageText: {
    color: Theme.ui.subTitleColor,
  },
  err: {
    fontSize: 14,
    marginBottom: getHeight(1.3),
    marginTop: getHeight(0.5),
  },
  iosInput: {
    paddingHorizontal: getWidth(4),
    minHeight: getSize(37),
    color: Theme.text.title,
  },
  autocompleteContainer: {
    flex: 1,
    left: 0,
    position: "absolute",
    right: 0,
    top: 0,
    zIndex: 1,
  },
})
