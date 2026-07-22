import React from "react"
import { TouchableOpacity, StyleSheet, TextStyle, ViewStyle } from "react-native"
import { Label12, Label12Bold } from "@components/Text"
import Theme from "@styles/Theme"
import { AppIcon } from "@components"
interface Props {
  text: string
  textStyle?: TextStyle
  buttonStyle?: ViewStyle
  onPress: () => void
  selected?: boolean
  disabled?: boolean
}
const MonthButton = ({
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
      <AppIcon
        icon={{
          name: "fh/calendar",
          color:
            selected == true
              ? Theme.brand.primary
              : disabled == true
              ? Theme.custom.borderColor
              : Theme.custom.calenderBrown,
          size: 30,
        }}
      />
      {selected == true ? (
        <Label12Bold style={[styles.txtStyle, textStyle, disabled && styles.disabledText]}>
          {text}
        </Label12Bold>
      ) : (
        <Label12 style={[styles.txtStyle, textStyle, disabled && styles.disabledText]}>
          {text}
        </Label12>
      )}
    </TouchableOpacity>
  )
}

const styles = StyleSheet.create({
  btnStyle: {
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: Theme.custom.white,
    width: 64.84,
    height: 83,
    borderRadius: 5,
    borderColor: Theme.custom.borderColor,
    borderWidth: 1,
    paddingTop: 7,
  },
  selectedButton: { borderColor: Theme.brand.primary, borderWidth: 2 },
  txtStyle: {
    color: Theme.custom.black,
    marginTop: 7,
    fontSize: 12,
  },
  selectedText: {
    fontWeight: "500",
  },
  disabledText: { color: Theme.custom.borderColor },
})

export default MonthButton
