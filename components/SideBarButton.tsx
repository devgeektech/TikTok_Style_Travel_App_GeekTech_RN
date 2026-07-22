import React, { FC } from "react"
import { View, ImageSourcePropType, ViewStyle, TextStyle } from "react-native"
import { BackgroundImage } from "@components/BackgroundImage"
import { Heading5 } from "@components"
import { ContentStyles } from "@styles/Content"
import { RectButton } from "react-native-gesture-handler"
interface SideBarButtonProps {
  source: ImageSourcePropType
  onPress: () => void
  redCircle?: boolean
  heading?: string
  title?: string
  imageStyle?: ViewStyle
  titleStyle?: TextStyle
  containerStyle?: ViewStyle
}

const SideBarButton: FC<SideBarButtonProps> = ({
  source,
  onPress,
  redCircle = false,
  heading,
  title,
  imageStyle,
  titleStyle,
  containerStyle,
}) => {
  return (
    <View style={[containerStyle]}>
      <BackgroundImage
        resizeMode={"contain"}
        style={[ContentStyles.backgroundImg, imageStyle]}
        source={source}
      >
        <RectButton style={ContentStyles.rectBtn} onPress={onPress}>
          {heading && <Heading5 style={ContentStyles.likeTxt}>{heading}</Heading5>}
          {redCircle && <View style={ContentStyles.redCircle} />}
        </RectButton>
      </BackgroundImage>
      {!!title && <Heading5 style={[ContentStyles.sideBarTxt, titleStyle]}>{title}</Heading5>}
    </View>
  )
}

export default SideBarButton
