import { Heading5, AppLoader } from "@components"
import theme from "@styles/Theme"
import React from "react"
import { StyleSheet, TouchableOpacity } from "react-native"

export const AppButton = ({ ...rest }) => {
  const {
    loading = false,
    btnTitle = "",
    onPress = () => null,
    btnStyle = {},
    textStyle = {},
    disabled = false,
  } = rest
  return (
    <TouchableOpacity
      disabled={loading || disabled}
      style={[styles.loginButton, { ...btnStyle }]}
      onPress={onPress}
      {...rest}
    >
      {loading ? (
        <AppLoader />
      ) : (
        <Heading5 style={[styles.loginButtonTxt, { ...textStyle }]}>{btnTitle}</Heading5>
      )}
    </TouchableOpacity>
  )
}

const styles = StyleSheet.create({
  loginButton: {
    backgroundColor: theme.ui.primaryButtonColor,
    justifyContent: "center",
    alignItems: "center",
    borderRadius: 10,
  },
  loginButtonTxt: {
    color: theme.ui.iconWhite,
    fontWeight: "800",
    fontSize: 15,
  },
})
