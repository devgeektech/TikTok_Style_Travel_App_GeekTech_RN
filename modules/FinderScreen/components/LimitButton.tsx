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
const LimitButton = ({
  text,
  buttonStyle,
  textStyle,
  onPress,
  selected = false,
  disabled = false,
}: Props) => {
  return (
    <TouchableOpacity
      style={[styles.btnStyle, buttonStyle, selected && styles.selectedButton]}
      onPress={onPress}
    >
      <Label16 style={[styles.txtStyle, textStyle, disabled && styles.disabledText]}>
        {text}
      </Label16>
    </TouchableOpacity>
  )
}

const styles = StyleSheet.create({
  btnStyle: {
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: Theme.custom.white,
    width: 84,
    height: 35,
    borderRadius: 15,
    borderColor: Theme.custom.borderColor,
    borderWidth: 2,
  },
  selectedButton: { borderColor: Theme.brand.primary },
  txtStyle: {
    color: Theme.custom.black,
  },
  disabledText: { color: Theme.custom.borderColor },
})

export default LimitButton
