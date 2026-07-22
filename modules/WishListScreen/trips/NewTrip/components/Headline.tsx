import React from "react"
import { View, ViewStyle, TouchableOpacity } from "react-native"
import { WishListStyles as styles } from "@styles/WishListStyles"
import { Label18Bold, Label11Light, CachedImage } from "@components"
import { useSelector } from "react-redux"
import { UserSelector } from "@redux/user/UserSelector"
interface Props {
  text1: string
  text2?: string
  style?: ViewStyle
  showLinkButton?: boolean
  onLinkPress?: () => void
}

const Headline = ({ text1, text2, style = {}, showLinkButton, onLinkPress }: Props) => {
  const language = useSelector(UserSelector.userLanguage)

  return (
    <View style={[styles.headlineContainer, { ...style }]}>
      <Label18Bold style={styles.headlineText}>{text1}</Label18Bold>
      <Label11Light style={styles.multiChoice}>{text2}</Label11Light>
      {showLinkButton == true && (
        <TouchableOpacity
          activeOpacity={0.6}
          style={styles.linkButtonContainer}
          onPress={onLinkPress}
        >
          <CachedImage
            source={
              language == "es"
                ? require("@assets/images/copyLink_ES.png")
                : require("@assets/images/copyLink.png")
            }
            style={{ height: 25, width: 120 }}
          />
        </TouchableOpacity>
      )}
    </View>
  )
}

export default Headline
