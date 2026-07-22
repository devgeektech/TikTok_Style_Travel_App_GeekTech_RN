import Theme from "./Theme"
import { getHeight, getSize, getWidth } from "./responsive"

import { Platform, StyleSheet } from "react-native"

const inputElevation =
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

export const reportProblemStyle = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Theme.ui.backgroundWhite,
  },
  scrollView: { flex: 1, backgroundColor: Theme.ui.backgroundWhite },
  scrollViewInner: { flex: 1, padding: getHeight(1), paddingVertical: 20 },
  bottomComp: { marginHorizontal: getWidth(4), marginTop: getHeight(2) },
  reportProblemTxt: { color: Theme.ui.subTitleColor },
  description: { textAlign: "justify", marginTop: getHeight(1) },
  inputContainer: {
    borderRadius: 5,
    marginTop: getHeight(2),
    height: getHeight(22),
    justifyContent: "center",
    alignItems: "center",
    ...inputElevation,
  },
  input: { height: "95%", width: "95%", textAlignVertical: "top", color: Theme.text.title },
  btn: { paddingVertical: getHeight(2), marginTop: getHeight(2) },
  support: {
    fontWeight: "bold",
    color: Theme.ui.iconColor,
    fontSize: getSize(13),
  },
})
