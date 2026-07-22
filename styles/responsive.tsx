import { RFValue } from "react-native-responsive-fontsize"
import {
  widthPercentageToDP as wd,
  heightPercentageToDP as hd,
} from "react-native-responsive-screen"

export function getSize(size) {
  return RFValue(size)
}

export function getWidth(width) {
  return wd(width)
}

export function getHeight(height) {
  return hd(height)
}
