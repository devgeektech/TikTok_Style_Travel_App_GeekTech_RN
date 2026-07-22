import { Heading2, Label15, AppIcon } from "@components"
import { settingsStyles } from "@styles"
import Theme from "@styles/Theme"
import React from "react"
import { TouchableOpacity, View } from "react-native"

export const Settings = ({ ...rest }) => {
  const {
    mainTitle = "",
    subTittle1 = "",
    iconName = null,
    secondIcon = null,
    showArrow = true,
    showArrow2 = true,
    subTittle2 = "",
    showDivider = true,
    onItem1Touch = () => null,
    onItem2Touch = () => null,
  } = rest

  return (
    <View style={settingsStyles.mainContainer}>
      <Heading2 style={settingsStyles.title}>{mainTitle}</Heading2>
      <TouchableOpacity onPress={onItem1Touch} style={settingsStyles.Container}>
        {iconName && <AppIcon icon={{ name: iconName, color: Theme.ui.iconColor, size: 20 }} />}
        <Label15 style={settingsStyles.subTitle}>{subTittle1}</Label15>
        {showArrow && (
          <AppIcon
            icon={{ name: "mt/keyboard-arrow-right", color: Theme.ui.iconColor, size: 25 }}
          />
        )}
      </TouchableOpacity>
      <TouchableOpacity onPress={onItem2Touch} style={[settingsStyles.Container]}>
        {secondIcon && <AppIcon icon={{ name: secondIcon, color: Theme.ui.iconColor, size: 20 }} />}
        <Label15 style={settingsStyles.subTitle}>{subTittle2}</Label15>
        {showArrow2 && (
          <AppIcon
            icon={{ name: "mt/keyboard-arrow-right", color: Theme.ui.iconColor, size: 25 }}
          />
        )}
      </TouchableOpacity>
      {showDivider && <View style={settingsStyles.divider} />}
    </View>
  )
}
