import { ProfileStyle } from "@styles/profile"
import React from "react"
import { SafeAreaView } from "react-native-safe-area-context"

export const SafeAreaa = ({ ...rest }) => {
  const { children = null } = rest
  return (
    <SafeAreaView style={ProfileStyle.container} {...rest}>
      {children}
    </SafeAreaView>
  )
}
