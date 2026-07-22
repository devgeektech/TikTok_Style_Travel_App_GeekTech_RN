import Theme from "./Theme"
import { getHeight } from "./responsive"

import { StyleSheet, Platform } from "react-native"
import { isIos } from "@helpers/UtilsHelper"

export const SignUpStyle = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Theme.ui.transparentColor,
    margin: 20,
  },
  inputContainer: {
    backgroundColor: Theme.ui.inputColor,
    borderColor: Theme.ui.inputColor,
  },
  input: (fontWeight: any): any => ({ flex: 1, padding: 15, fontWeight, color: Theme.text.title }),
  terms: {
    fontSize: 14,
    color: Theme.ui.backgroundWhite,
    // textAlign: "center",
    zIndex: 5,
  },
  termsButton: { marginTop: 10, zIndex: 5, marginLeft: 10 },
  termTxt: { fontSize: 14, color: Theme.text.termsTextColor, textAlign: "center", marginTop: 10 },
  radioBtnContainer: {
    marginTop: 4,
    marginBottom: 4,
  },
  err: {
    fontSize: isIos() ? 14 : 12,
    marginBottom: isIos() ? 5 : 4,
    marginTop: isIos() ? 3 : 2,
  },
  overDropDown: {
    padding: 10,
    width: "100%",
    marginTop: 10,
    // backgroundColor: Theme.ui.inputColor,
    backgroundColor: Theme.custom.white,
    borderRadius: 10,
    maxHeight: isIos() ? getHeight(23) : getHeight(28),
    zIndex: 10,
  },
  buttonContainer: {
    justifyContent: "center",
    alignItems: "center",
    position: "absolute",
    bottom: Platform.OS == "ios" ? 38 : 14,
    alignSelf: "center",
    // backgroundColor: "#04323F",
    borderRadius: 15,
  },
  submit: {
    height: 40,
    width: 150,
    alignSelf: "center",
    borderRadius: 15,
  },
  headerButtonWrapper: {
    flexDirection: "row",
    marginVertical: 10,
    justifyContent: "space-between",
    alignItems: "center",
  },
  headerButtonStyle: {
    paddingVertical: 3,
    flexGrow: 1,
    backgroundColor: Theme.ui.inputIcon,
    borderColor: Theme.custom.lightGrey,
    borderWidth: 3,
    borderRadius: 50,
    marginHorizontal: 10,
  },
  headerButtonTextStyle: {
    color: Theme.custom.lightGrey,
  },
  headerActiveButton: {
    paddingVertical: 3,
    flexGrow: 1,
    borderWidth: 3,
    borderRadius: 50,
    marginHorizontal: 10,
    backgroundColor: Theme.brand.primaryLight,
    borderColor: Theme.brand.primary,
  },
  headerBtnActiveText: {
    color: Theme.custom.black,
  },
  blackText : {
    color: '#000'
  }
})
