import React, { useState, useEffect } from "react"
import { CountriesStyles as styles } from "@styles/CountriesStyles"
import { Label18Bold, Label16Bold } from "@components/Text"
import { View, TouchableOpacity, Platform } from "react-native"
import { CachedImage } from "@components"
import { getDiscoverImage } from "@helpers/UtilsHelper"
import { useDispatch, useSelector } from "react-redux"
import { getSpotProfileContent } from "@redux/posts/PostActions"
import { UserSelector } from "@redux/user/UserSelector"

const PopularAttractionItem = ({ item }) => {
  const { english_name, spanish_name } = item
  const language = useSelector(UserSelector.userLanguage)

  const [uri, setUri] = useState("")
  useEffect(() => {
    const url = getDiscoverImage(item)
    setUri(url)
  }, [item])
  const dispatch = useDispatch()
  return (
    <TouchableOpacity
      activeOpacity={0.8}
      onPress={() =>
        dispatch(
          getSpotProfileContent({ spot_id: item.spot_id, onlyVertical: true, spotData: item }),
        )
      }
    >
      <View style={styles.attractionItem}>
        {uri !== "" && (
          <CachedImage
            style={styles.attractionImage}
            source={{
              uri: uri,
            }}
          />
        )}

        <Label16Bold style={styles.attractionName} numberOfLines={3}>
          {language == "es" ? spanish_name : english_name}
        </Label16Bold>
      </View>
    </TouchableOpacity>
  )
}

export default PopularAttractionItem
