import React, { FC, useState, useEffect } from "react"
import { CountriesStyles as styles } from "@styles/CountriesStyles"
import { Label18Bold } from "@components/Text"
import { View, TouchableOpacity } from "react-native"
import { getDiscoverImage } from "@helpers/UtilsHelper"
import { CachedBackgroundImage, CachedImage } from "@components"
import { PlayButton } from "@components/PlayButton"
import { useSelector } from "react-redux"
import { UserSelector } from "@redux/user/UserSelector"
interface ListItemProps {
  item: any
  onPress: () => void
  onPlayPress: () => void
}

const INFO_IMAGE = require("@assets/images/info.png")

const PopularDestinationItem: FC<ListItemProps> = ({ item, onPress, onPlayPress }) => {
  const [image, setImage] = useState(getDiscoverImage(item))
  const { english_name, spanish_name } = item
  const language = useSelector(UserSelector.userLanguage)

  useEffect(() => {
    setImage(getDiscoverImage(item))
  }, [item])
  return (
    <View style={{ minHeight: 220, paddingBottom: 10 }}>
      <TouchableOpacity style={styles.infoButton} onPress={onPress} activeOpacity={0.5}>
        <CachedImage source={INFO_IMAGE} style={styles.infoIcon} />
      </TouchableOpacity>

      <View style={styles.destinationItem}>
        <TouchableOpacity activeOpacity={0.5} onPress={onPlayPress}>
          <CachedBackgroundImage
            source={{ uri: image }}
            imageStyle={styles.itemImageStyle}
            style={styles.itemImage}
          >
            <PlayButton onPress={onPlayPress} style={styles.playBtn} size={13} />

            <View style={styles.popularItemBottomContainer}>
              <Label18Bold style={styles.destinationText} numberOfLines={2}>
                {language == "es" ? spanish_name : english_name}
              </Label18Bold>
            </View>
          </CachedBackgroundImage>
        </TouchableOpacity>
      </View>
    </View>
  )
}

export default PopularDestinationItem
