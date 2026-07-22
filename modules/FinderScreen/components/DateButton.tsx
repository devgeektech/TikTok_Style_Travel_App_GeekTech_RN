import React from "react"
import { TouchableOpacity, StyleSheet, TextStyle, ViewStyle } from "react-native"
import Theme from "@styles/Theme"
import { Label16 } from "@components/Text"
interface Props {
  text: string
  textStyle?: TextStyle
  buttonStyle?: ViewStyle
  onPress: () => void
  selected?: boolean
  disabled?: boolean
}
const DateButton = ({
  text,
  buttonStyle,
  textStyle,
  onPress,
  selected = false,
  disabled = false,
}: Props) => {
  return (
    <TouchableOpacity
      disabled={disabled}
      style={[styles.btnStyle, buttonStyle, selected && styles.selectedButton]}
      onPress={onPress}
    >
      <Label16 style={[styles.txtStyle, textStyle]}>{text == "" ? "Date" : text}</Label16>
    </TouchableOpacity>
  )
}

const styles = StyleSheet.create({
  btnStyle: {
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: Theme.custom.white,
    width: 150,
    height: 33,
    borderRadius: 10,
    borderColor: Theme.custom.black,
    borderWidth: 1,
    alignSelf: "center",
    marginTop: 20,
  },
  selectedButton: { backgroundColor: Theme.custom.black },
  txtStyle: {
    color: Theme.custom.black,
  },
})

export default DateButton
