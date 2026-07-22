import Theme from "@styles/Theme"
import React from "react"
import { ActivityIndicator } from "react-native"

export const AppLoader = ({ ...rest }) => {
  return <ActivityIndicator animating color={Theme.ui.secondaryCtaDisabled} {...rest} />
}
