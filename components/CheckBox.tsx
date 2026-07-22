import Theme from "@styles/Theme"
import React from "react"
import { StyleSheet, View, TouchableOpacity } from "react-native"
import Icon from "react-native-vector-icons/Entypo"
export const CheckBox = ({ ...rest }) => {
  const { checked = false, children = null, onTouch } = rest
  return (
    <View style={styles.mainContainer} {...rest}>
      <TouchableOpacity
        activeOpacity={1}
        onPress={onTouch}
        style={[styles.container, checked && { backgroundColor: Theme.custom.checkColor }]}
      >
        {checked ? <Icon name={"check"} size={20} color={Theme.custom.checkIcon} /> : <></>}
      </TouchableOpacity>
      {children}
    </View>
  )
}
const styles = StyleSheet.create({
  mainContainer: {
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
  },
  container: {
    justifyContent: "center",
    alignItems: "center",
    minHeight: 20,
    maxHeight: 20,
    maxWidth: 20,
    minWidth: 20,
    backgroundColor: Theme.ui.checkboxColor,
    borderRadius: 5,
    marginTop: 10,
  },
})
