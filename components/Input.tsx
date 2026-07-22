import { isIos } from "@helpers/common"
import theme from "@styles/Theme"
import React, { useState } from "react"
import { StyleSheet, TextInput, View, TouchableOpacity } from "react-native"
import Icon from "react-native-vector-icons/dist/Feather"
import Theme from "@styles/Theme"
import { CachedImage } from "@components"

export const Input = ({ ...rest }) => {
  const {
    iconName = null,
    containerStyle = {},
    focusedStyle = {},
    iconColor = Theme.ui.inputIcon,
    inputStyle = {},
    passwordFiled = false,
    position = "",
    showCloseIcon = false,
    onPressCloseIcon,
    value,
    image,
    showBorderStyleIfValue = false,
    length = 0,
  } = rest
  const [secure, setSecure] = useState(true)
  const [focused, setFocused] = useState(false)
  return (
    <View
      style={[
        styles.inputContainer,
        { ...containerStyle },
        (focused || length > 0) && { ...focusedStyle },
        showBorderStyleIfValue == true && value?.length > 0 && { ...focusedStyle },
      ]}
    >
      {iconName && <Icon style={styles.inputIcon} name={iconName} size={23} color={iconColor} />}
      {image && <CachedImage style={{ width: 16, height: 18, marginLeft: 6 }} source={image} />}
      <TextInput
        // autoCapitalize={"none"}
        autoCorrect={false}
        style={[styles.input, inputStyle]}
        underlineColorAndroid={"transparent"}
        secureTextEntry={passwordFiled && secure}
        {...rest}
        onFocus={() => setFocused(true)}
        onBlur={() => setFocused(false)}
      />
      {passwordFiled && (
        <TouchableOpacity
          activeOpacity={1}
          onPress={() => {
            setSecure(!secure)
          }}
          style={[styles.eyeIcon, position == "absolute" && styles.absoluteStyle]}
        >
          <Icon
            style={styles.inputIcon}
            name={secure ? "eye" : "eye-off"}
            size={20}
            color={iconColor}
          />
        </TouchableOpacity>
      )}
      {showCloseIcon && value.length > 0 && (
        <TouchableOpacity activeOpacity={1} onPress={onPressCloseIcon} style={styles.closeBtn}>
          <Icon style={styles.inputIcon} name={"x"} size={23} color={iconColor} />
        </TouchableOpacity>
      )}
    </View>
  )
}

const styles = StyleSheet.create({
  inputContainer: {
    borderWidth: 1,
    borderRadius: 10,
    borderColor: theme.ui.inputBorder,
    backgroundColor: theme.ui.backgroundWhite,
    flexDirection: "row",
    alignItems: "center",
  },
  inputIcon: {
    marginLeft: 10,
  },
  eyeIcon: {
    marginRight: 10,
    zIndex: 4,
  },
  input: {
    padding: isIos() ? 15 : 10,
    flex: 1,
    color: Theme.custom.black,
  },
  absoluteStyle: {
    position: "absolute",
    zIndex: 1,
    right: 5,
  },
  closeBtn: { marginRight: 10 },
})
