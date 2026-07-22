import React from "react"
import { Input } from "@components"
import { StyleSheet, Platform } from "react-native"

const PriceInput = ({ value, onChangeText, placeholder = "", ...rest }) => {
  return (
    <Input
      containerStyle={styles.container}
      style={styles.input}
      value={value}
      onChangeText={onChangeText}
      placeholder={placeholder}
      {...rest}
    />
  )
}
const styles = StyleSheet.create({
  container: {
    width: 128,
    height: Platform.OS == "ios" ? 33 : 40,
    marginHorizontal: 12,
  },
  input: { width: 128, height: Platform.OS == "ios" ? 33 : 40, paddingHorizontal: 10 },
})

export default PriceInput
