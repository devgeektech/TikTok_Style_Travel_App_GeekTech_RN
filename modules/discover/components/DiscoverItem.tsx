import React, { useState, useEffect } from "react"
import { DiscoverStyles as styles } from "@styles/DiscoverStyles"
import { PlayButton } from "@components/PlayButton"
import { Label20Bold } from "@components/Text"
import { View, TouchableOpacity } from "react-native"
import NavigationService from "@navigation/NavigationService"
import { useDispatch, useSelector } from "react-redux"
import { CachedBackgroundImage, CachedImage } from "@components"

import { getDiscoverImage } from "@helpers/UtilsHelper"
import { getSpotProfileContent } from "@redux/posts/PostActions"
import { UserSelector } from "@redux/user/UserSelector"
import { getPlaceSpotProfile } from "@redux/spotProfile/SpotProfileActions"
import { useAmplitude } from "@hooks/useAmplitude"
import { Console } from "console"
const INFO_IMAGE = require("@assets/images/info.png")
interface Props {
  item: any
}

const DiscoverItem = ({ item }: Props) => {
  const dispatch = useDispatch()
  const [image, setImage] = useState("")
  const language = useSelector(UserSelector.userLanguage)
  const user = useSelector(UserSelector.currentUser)
  const [ampInstance] = useAmplitude()

  useEffect(() => {
    setImage(getDiscoverImage(item))
  }, [item])

  const getLeftTitle = (item) => {
    if (item?.upperLevel) {
      const { upperLevel } = item
      if (upperLevel?.isProvince == true) {
        return language == "es"
          ? upperLevel.province.spanish_name
          : upperLevel.province.english_name
      } else if (upperLevel?.isRegion == true) {
        return language == "es" ? upperLevel.region.spanish_name : upperLevel.region.english_name
      } else if (upperLevel?.isCountry == true) {
        return language == "es" ? upperLevel.country.spanish_name : upperLevel.country.english_name
      }
    }
  }

  const getReferenceAirport = (item) => {
    if (item?.upperLevel) {
      const { upperLevel } = item
      if (upperLevel?.isProvince == true) {
        return upperLevel.province.reference_airport
      } else if (upperLevel?.isRegion == true) {
        return upperLevel.region.reference_airport
      } else if (upperLevel?.isCountry == true) {
        return upperLevel.country.reference_airport
      }
    }
  }
  const onPlayPress = () => {
    ampInstance.logEvent("DISCOVER_WATCHED", {
      user_id: user.user_id,
      username: user.username,
      event_trigger_from: "Discover reel",
    })

    if (item?.is_country == true) {
      dispatch(
        getSpotProfileContent({ country_id: item.country_id, onlyVertical: true, spotData: item }),
      )
    } else if (item?.is_region == true) {
      dispatch(
        getSpotProfileContent({ region_id: item.region_id, onlyVertical: true, spotData: item }),
      )
    } else if (item?.is_city == true) {
      dispatch(getSpotProfileContent({ city_id: item.city_id, onlyVertical: true, spotData: item }))
    }
  }
  return (
    <View style={styles.discoverItemContainer}>
      <View style={styles.discoverItem}>
        <CachedBackgroundImage
          source={{ uri: image }}
          imageStyle={styles.itemImageStyle}
          style={styles.itemImage}
        >
          <PlayButton onPress={onPlayPress} style={styles.playButton} />

          <TouchableOpacity
            style={styles.infoButton}
            onPress={() => {
              let itemData = { ...item }
              itemData.fromDestination = true

              dispatch(getPlaceSpotProfile({ place: itemData, isTrending: false }))
              ampInstance.logEvent("I_SPOT_CHECKED", {
                user_id: user.user_id,
                username: user.username,
                event_trigger_from: "Discover reel",
              })
            }}
            activeOpacity={0.5}
          >
            <CachedImage source={INFO_IMAGE} style={styles.infoIcon} />
          </TouchableOpacity>
          <View style={styles.itemTextContainer}>
            <Label20Bold style={styles.discoverItemTitle} numberOfLines={1}>
              {language == "es" ? item?.spanish_name : item?.english_name}
            </Label20Bold>
          </View>
        </CachedBackgroundImage>
      </View>
    </View>
  )
}

export default DiscoverItem
