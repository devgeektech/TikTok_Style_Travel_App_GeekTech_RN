import Theme from "./Theme"
import { StyleSheet, Dimensions, Platform } from "react-native"
import { getHeight, getSize, getWidth } from "./responsive"

export const MyPassportStyles = StyleSheet.create({
  container: {
    marginBottom: 10,
    flex: 1,
  },
  mapView: {
    height: getHeight(29),
    width: getWidth(100),
    //borderBottomWidth: 10,
    //paddingBottom: 10,

    margin: 0,

    //flex: 1,
  },
  DetailViewContainer: {
    flex: 2,
    borderTopWidth: 10,
    borderColor: "#00F3CD",
    marginTop: 2,
  },
  HeadingView: {
    backgroundColor: "white",
    height: getHeight(6),
    width: getWidth(32),
    position: "absolute",
    left: getWidth(35),
    top: getHeight(-4),
  },
  Heading: {
    fontSize: getSize(24),
    textAlign: "center",
    fontWeight: "700",
    padding: 5,
    fontFamily: "Comfortaa",
  },
  Row1: {
    flexDirection: "row",
  },
  profileImage: {
    borderRadius: 55,
    marginTop: 10,
    marginLeft: 10,
    height: 110,
    width: 110,
    borderWidth: 2,
    borderColor: Theme.ui.inputBorderColor,
  },
  UserName: {
    marginTop: 25,
    fontSize: getSize(18),
    fontWeight: "400",
    marginLeft: 6,
    fontFamily: "Roboto-Regular",
  },
  CenterView: {
    flex: 1,
    marginRight: getWidth(8),
    justifyContent: "flex-start",
    flexDirection: "column",
  },
  VisitDetails: {
    marginTop: 5,
    marginRight: getWidth(7),
    fontSize: getSize(27),
    textAlign: "right",
    fontFamily: "Roboto-Regular",
    fontWeight: "700",
  },
  VisitDetails1: {
    // marginRight: 20,
    fontSize: getSize(16),
    fontWeight: "400",
    fontFamily: "RobotoCondensed-Bold",
    textAlign: "right",
  },
  VisitDetails2: {
    //marginRight: 20,
    textAlign: "right",
    fontSize: getSize(16),
    fontWeight: "400",
    fontFamily: "RobotoCondensed-Bold",
  },

  continentListContainer: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "center",
    marginBottom: 20,
  },
  continentListContainer2: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "center",
    width: "80%",
    alignSelf: "center",
  },
  continentListImageView: {
    marginHorizontal: getWidth(0.8),
    marginVertical: getHeight(1.5),
    height: 80,
    width: 80,
  },
  continentListImage: {
    height: 80,
    width: 80,
  },
  continentListText: {
    textAlign: "center",
    fontSize: getSize(12),
  },
  shareImage: {
    width: 60,
    height: 60,
  },
  shareImageView: {
    position: "absolute",
    top: getHeight(71),
    left: getWidth(80),
  },
})
