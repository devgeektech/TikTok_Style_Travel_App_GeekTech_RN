import React from "react"
var Spinner = require("react-native-spinkit")
import Theme from "@styles/Theme"
import { View, Dimensions } from "react-native"
interface Props {
  visible: boolean
  size?: number
  color?: string
}
const { width, height } = Dimensions.get("window")
export const Loading = ({
  visible = false,
  size = 30,
  color = Theme.ui.appSecondaryColor,
}: Props) => {
  if (visible)
    return (
      <View
        style={{
          position: "absolute",
          width,
          height,
          justifyContent: "center",
          alignItems: "center",
          zIndex: 100,
        }}
      >
        <Spinner isVisible={visible} size={size} color={color} type={"Circle"} />
      </View>
    )
  return <View />
}
