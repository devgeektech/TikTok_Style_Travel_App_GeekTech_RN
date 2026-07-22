import Theme from "./Theme"
import { StyleSheet } from "react-native"

export const UpdateVersionStyles = StyleSheet.create({
  safeArea: {
    backgroundColor: Theme.brand.secondary,
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    paddingHorizontal: 36,
  },
  appLogo: {
    marginLeft: 25,
    height: 160,
  },
  title: {
    color: Theme.ui.inputBackground,
  },
  description: {
    color: Theme.ui.inputBackground,
    paddingVertical: 16,
    textAlign: "center",
  },
  button: {
    marginTop: 18,
    width: "100%",
    backgroundColor: Theme.ui.inputBackground,
    alignItems: "center",
  },
  buttonText: {
    color: Theme.brand.secondary,
    paddingHorizontal: 16,
    paddingVertical: 16,
  },
})
