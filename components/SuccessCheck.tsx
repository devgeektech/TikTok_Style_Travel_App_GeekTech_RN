import { AppIcon } from "@components"
import { successCheckStyles } from "@styles/SuccessCheck"
import Theme from "@styles/Theme"
import React, { useState } from "react"
import { useEffect } from "react"
import { View } from "react-native"

export const SuccessCheck = ({ ...rest }) => {
  const { showSuccess = false, onClose = () => null } = rest
  const [isSuccessFull, setIsSuccessFull] = useState(false)

  useEffect(() => {
    let timer = null
    if (showSuccess === true) {
      setIsSuccessFull(true)
      timer = setTimeout(() => {
        setIsSuccessFull(false)
        onClose()
      }, 2000)
    } else {
      setIsSuccessFull(false)
      onClose()
    }
    return function cleanUp() {
      timer = null
    }
  }, [showSuccess])
  return isSuccessFull ? (
    <View style={successCheckStyles.iconContainer} {...rest}>
      <AppIcon
        icon={{
          name: "ev/check",
          size: 100,
          style: successCheckStyles.icon,
          color: Theme.ui.appSecondaryColor,
        }}
      />
    </View>
  ) : null
}
