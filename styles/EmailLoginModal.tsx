import Theme from "./Theme"
import { getHeight } from "./responsive"

import { StyleSheet } from "react-native"

export const EmailLoginStyle = StyleSheet.create({
  errorText: {
    color: "red",
    fontSize: 14,
    marginTop: getHeight(0.5),
    marginLeft: getHeight(2.5),
  },
  modalContainer: {
    paddingHorizontal: 20,
    marginTop: 20,
    flex: 1,
    paddingBottom: getHeight(6),
    paddingTop: getHeight(3),
  },
  txt: {
    fontWeight: "700",
    textAlign: "center",
  },
  btn: {
    padding: 12,
    marginVertical: 20,
  },

  txt2: {
    fontSize: 14,
    fontWeight: "400",
    color: Theme.text.title,
    textAlign: "center",
    marginTop: 20,
    marginBottom: 4,
  },
  spacer: {
    marginTop: 20,
  },
})
