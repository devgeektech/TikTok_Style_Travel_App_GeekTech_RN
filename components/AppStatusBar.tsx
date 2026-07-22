import React from "react"
import { StatusBar } from "react-native"

export const AppStatuBar = ({ ...rest }) => (
  <StatusBar barStyle={"dark-content"} translucent backgroundColor={"transparent"} {...rest} />
)
