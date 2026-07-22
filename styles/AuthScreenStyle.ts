import theme from "./Theme"

import { Dimensions, StyleSheet, Platform } from "react-native"

const { height } = Dimensions.get("window")
export const AuthScreenStyle = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "space-between",
    alignItems: "center",
  },
  appLogo: {
    height: "90%",
    width: "90%",
    marginLeft: 20,
  },
  appLogoContainer: {
    height: 81,
    width: 253,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: theme.ui.appLogoCardColor,
    borderTopRightRadius: 30,
    borderBottomLeftRadius: 30,
    alignSelf: "center",
    paddingTop: 13,
    marginTop: 234,
  },
  loginButton: {
    paddingHorizontal: 50,
    paddingVertical: 14,
  },
  loginButtonTxt: {
    color: theme.ui.iconWhite,
  },
  signUpButton: {
    marginLeft: 19,
    backgroundColor: theme.ui.backgroundWhite,
    paddingHorizontal: 50,
    paddingVertical: 14,
  },
  signUpButtonTxt: {
    color: theme.text.secondaryButton,
  },
  btnsContainer: {
    flexDirection: "row",
    width: "100%",
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 45,
  },
})
