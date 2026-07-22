import React, { FC, useState, useEffect } from "react"
import { CountriesStyles as styles } from "@styles/CountriesStyles"
import { Label18Bold } from "@components/Text"
import { View, TouchableOpacity } from "react-native"
import { getDiscoverImage } from "@helpers/UtilsHelper"
import { CachedBackgroundImage } from "@components"
import { useSelector } from "react-redux"
import { UserSelector } from "@redux/user/UserSelector"
interface ListItemProps {
  item: any
  onPress: () => void
}

const ListItem: FC<ListItemProps> = ({ item, onPress }) => {
  const [image, setImage] = useState(getDiscoverImage(item))
  const { english_name, spanish_name } = item
  const language = useSelector(UserSelector.userLanguage)

  useEffect(() => {
    setImage(getDiscoverImage(item))
  }, [item])
  return (
    <TouchableOpacity activeOpacity={0.8} onPress={onPress}>
      <View style={styles.destinationItem}>
        <CachedBackgroundImage
          source={{ uri: image }}
          imageStyle={styles.itemImageStyle}
          style={styles.itemImage}
        >
          <View style={styles.itemBottomContainer}>
            <Label18Bold style={styles.destinationText}>
              {language == "es" ? spanish_name : english_name}
            </Label18Bold>
          </View>
        </CachedBackgroundImage>
      </View>
    </TouchableOpacity>
  )
}

export default ListItem
