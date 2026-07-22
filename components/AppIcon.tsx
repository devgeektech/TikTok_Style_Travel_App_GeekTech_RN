import React from "react"
import AntDesign from "react-native-vector-icons/AntDesign"
import Entypo from "react-native-vector-icons/Entypo"
import EvilIcon from "react-native-vector-icons/EvilIcons"
import FeatherIcons from "react-native-vector-icons/Feather"
import Feather from "react-native-vector-icons/dist/Feather"
import FontAwesome from "react-native-vector-icons/FontAwesome"
import FontAwesome5 from "react-native-vector-icons/FontAwesome5"
import Fontisto from "react-native-vector-icons/Fontisto"
import Foundation from "react-native-vector-icons/Foundation"
import Ionicons from "react-native-vector-icons/Ionicons"
import MaterialCommunityIcons from "react-native-vector-icons/MaterialCommunityIcons"
import MaterialIcons from "react-native-vector-icons/MaterialIcons"
import Octicons from "react-native-vector-icons/Octicons"
import SimpleLineIcons from "react-native-vector-icons/SimpleLineIcons"

/**
 * Component to render different icons from different icon providers
 */

const defaultSettings = {
  color: "#009df5",
  size: 23,
}

export const AppIcon = ({ icon, onPress }) => {
  const _settings = { ...defaultSettings, ...icon }
  const { name, color, size, style } = _settings
  const [provider, iconName] = name.split("/")

  if (provider === "fa") {
    return <FontAwesome onPress={onPress} name={iconName} color={color} size={size} style={style} />
  } else if (provider === "fa5") {
    return (
      <FontAwesome5 onPress={onPress} name={iconName} color={color} size={size} style={style} />
    )
  } else if (provider === "oct") {
    return <Octicons onPress={onPress} name={iconName} color={color} size={size} style={style} />
  } else if (provider === "sl") {
    return (
      <SimpleLineIcons onPress={onPress} name={iconName} color={color} size={size} style={style} />
    )
  } else if (provider === "ft") {
    return <Fontisto onPress={onPress} size={size} style={style} name={iconName} color={color} />
  } else if (provider === "mc") {
    return (
      <MaterialCommunityIcons
        onPress={onPress}
        name={iconName}
        size={size}
        style={style}
        color={color}
      />
    )
  } else if (provider === "fo") {
    return <Foundation onPress={onPress} name={iconName} size={size} style={style} color={color} />
  } else if (provider === "mt") {
    return (
      <MaterialIcons onPress={onPress} name={iconName} color={color} size={size} style={style} />
    )
  } else if (provider === "fh") {
    return (
      <FeatherIcons onPress={onPress} name={iconName} color={color} size={size} style={style} />
    )
  } else if (provider === "feather") {
    return <Feather onPress={onPress} name={iconName} color={color} size={size} style={style} />
  } else if (provider === "ad") {
    return <AntDesign onPress={onPress} name={iconName} color={color} size={size} style={style} />
  } else if (provider === "et") {
    return <Entypo onPress={onPress} name={iconName} color={color} size={size} style={style} />
  } else if (provider === "ii") {
    return <Ionicons onPress={onPress} name={iconName} color={color} size={size} style={style} />
  } else if (provider === "ev") {
    return <EvilIcon onPress={onPress} name={iconName} color={color} size={size} style={style} />
  }

  return null
}
