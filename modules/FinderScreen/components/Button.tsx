import React from "react"
import { TouchableOpacity, StyleSheet, TextStyle, ViewStyle } from "react-native"
import { Heading5 } from "@components/Text"
import Theme from "@styles/Theme"
interface Props {
  text: string
  textStyle?: TextStyle
  buttonStyle?: ViewStyle
  onPress: () => void
  selected?: boolean
  disabled?: boolean
}
const Button = ({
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
      <Heading5 style={[styles.txtStyle, textStyle]}>{text}</Heading5>
    </TouchableOpacity>
  )
}

const styles = StyleSheet.create({
  btnStyle: {
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: Theme.custom.white,
    width: 184,
    height: 35.5,
    borderRadius: 22,
    borderColor: Theme.brand.primary,
    borderWidth: 2,
    alignSelf: "center",
  },
  selectedButton: { backgroundColor: Theme.ui.inputBorderColor },
  txtStyle: {
    color: Theme.custom.black,
  },
})

export default Button
