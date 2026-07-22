import React, { FC, useEffect, useRef, useState } from "react"
import { DiscoverStyles as styles } from "@styles/DiscoverStyles"
import { TrendingDesStyles } from "@styles/TrendingDesStyles"
import { useSelector } from "react-redux"
import { Heading25, Label16Bold } from "@components/Text"
import { View, FlatList, TouchableOpacity, Animated, Image } from "react-native"
import { spotProfileSelector } from "@redux/spotProfile/SpotProfileSlector"
import { useLanguageHelper } from "@helpers/LanguageHelper"

import { useDispatch } from "react-redux"
import { CachedBackgroundImage } from "@components/CachedBackgroundImage"

import Theme from "@styles/Theme"
import { TRENDING_DES_IMAGE } from "@helpers/constant"
import {
  getActivityAttractions,
  getSpotProfileContent,
  setMapPostContent,
} from "@redux/posts/PostActions"
import StorageHelper from "@helpers/StorageHelper"
import {
  getPlaceSpotProfile,
  getSpotProfileCategoryReel,
} from "@redux/spotProfile/SpotProfileActions"
import NavigationService from "@navigation/NavigationService"
import { UserSelector } from "@redux/user/UserSelector"

interface TrendingDestinationProps {}
const TrendingDestination: FC<TrendingDestinationProps> = () => {
  const placeSpotProfile = useSelector(spotProfileSelector.placeSpotProfile)
  const searchedDestinations = useSelector(UserSelector.searchedDestinations)
  const { translation } = useLanguageHelper()
  const dispatch = useDispatch()
  const language = useSelector(UserSelector.userLanguage)
  const [selectedIndex, setSelectedIndex] = useState(null)
  const animationValue = useRef(new Animated.Value(1)).current

  const onPressCity = (index: number) => {
    // if (index === selectedIndex) {
    //   Animated.timing(animationValue, {
    //     toValue: 0,
    //     duration: 500,
    //     useNativeDriver: false,
    //   }).start(() => {
    //     setSelectedIndex(null)
    //   })
    // } else {
    //   Animated.timing(animationValue, {
    //     toValue: 1,
    //     duration: 500,
    //     useNativeDriver: false,
    //   }).start(() => {
    //     setSelectedIndex(index)
    //   })
    // }
  }

  const renderItem = ({ item, index }) => {
    var itemData = {
      accomodation: "5",
      airport_id: null,
      arts_and_culture: "5",
      attractions: "5",
      beach: "5",
      city_id: 23,
      country_id: 1,
      created_at: "2021-11-15T15:34:38.000Z",
      discover_image_1:
        "https://beder-app.s3.eu-west-3.amazonaws.com/SPOT_PROFILES/COUNTRIES/EUROPE/Spain/Catalonia/Barcelona/biel-morro-d0xjEv-WJQk-unsplas.jpg",
      discover_image_2:
        "https://beder-app.s3.eu-west-3.amazonaws.com/SPOT_PROFILES/COUNTRIES/EUROPE/Spain/Catalonia/Barcelona/florencia-potter-s2q1_cxLHSE-unsplas.jpg",
      discover_image_3:
        "https://beder-app.s3.eu-west-3.amazonaws.com/SPOT_PROFILES/COUNTRIES/EUROPE/Spain/Catalonia/Barcelona/pexels-maria-orlova-494778.jpg",
      english_name: "Barcelona",
      food: "5",
      fromDestination: true,
      google_api_level: "locality",
      google_id: "ChIJ5TCOcRaYpBIRCmZHTz37sEQ",
      is_city: true,
      nature: "2",
      nightlife: "5",
      province_id: 25,
      reference_airport: "BCN",
      region_id: 10,
      spanish_name: "Barcelona",
      sports_and_adventure: "3",
      spot_image:
        "https://beder-app.s3.eu-west-3.amazonaws.com/SPOT_PROFILES/COUNTRIES/EUROPE/Spain/Catalonia/Barcelona/Barcelona+Portada+SPOT.jpg",
      spots_are_loaded: 1,
      sub_province_id: null,
      top_area_level_1: null,
      top_area_level_2: null,
      top_area_level_3: 1,
      top_spot_level_1: 1,
      top_spot_level_2: 1,
      top_spot_level_3: null,
    }
    return (
      <View style={TrendingDesStyles.rowContainer}>
        <TouchableOpacity
          onPress={() => onPressCity(index)}
          activeOpacity={1}
          style={TrendingDesStyles.rowButtonContainer}
        >
          <CachedBackgroundImage
            source={{
              uri: "https://beder-app.s3.eu-west-3.amazonaws.com/SPOT_PROFILES/COUNTRIES/EUROPE/Spain/Catalonia/Barcelona/Barcelona+Portada+SPOT.jpg",
            }}
            imageStyle={styles.itemImageStyle}
            style={styles.itemImage}
          >
            <View style={TrendingDesStyles.cityNameContainer}>
              <Label16Bold style={TrendingDesStyles.cityName}>Barcelona</Label16Bold>
            </View>
          </CachedBackgroundImage>
        </TouchableOpacity>
        <Animated.View
          style={[
            {
              width: 220,

              // animationValue.interpolate({
              //   inputRange: [0, 1],
              //   outputRange: [0, 220],
              // }),
            },
            TrendingDesStyles.animatedContainer,
          ]}
        >
          <View style={TrendingDesStyles.expanedContainer}>
            <TouchableOpacity
              onPress={() =>
                dispatch(
                  getSpotProfileCategoryReel({
                    city_id: 23,
                    country_id: 1,
                    region_id: 10,
                    category_id: 1,
                    province_id: 25,
                  }),
                )
              }
              activeOpacity={1}
            >
              <View style={{ alignItems: "center" }}>
                <Image
                  resizeMode="contain"
                  style={TrendingDesStyles.playTextImage}
                  source={TRENDING_DES_IMAGE.playTextEN}
                />
                <Image
                  resizeMode="contain"
                  style={TrendingDesStyles.playIcon}
                  source={TRENDING_DES_IMAGE.playIcon}
                />
              </View>
            </TouchableOpacity>
            <TouchableOpacity
              style={{ paddingHorizontal: 8 }}
              onPress={() => {
                dispatch(getPlaceSpotProfile({ place: itemData, isTrending: false }))
              }}
              activeOpacity={1}
            >
              <View style={{ alignItems: "center" }}>
                <Image
                  resizeMode="contain"
                  style={TrendingDesStyles.moreTextView}
                  source={
                    language === "en"
                      ? TRENDING_DES_IMAGE.moreTextEN
                      : TRENDING_DES_IMAGE.moreTextES
                  }
                />
                <Image
                  resizeMode="contain"
                  style={TrendingDesStyles.playIcon}
                  source={TRENDING_DES_IMAGE.moreInfo}
                />
              </View>
            </TouchableOpacity>
            <TouchableOpacity
              onPress={() => {
                dispatch(getPlaceSpotProfile({ place: itemData, isTrending: true }))
                dispatch(setMapPostContent({ city_id: 23, onlyVertical: true }))
                dispatch(getActivityAttractions(23))

                NavigationService.navigate("SpotProfileCategoriesScreen", {
                  spotProfile: placeSpotProfile,
                  isCity: true,
                  city_id: 23,
                })
              }}
              activeOpacity={1}
            >
              <View style={{ alignItems: "center" }}>
                <Image
                  resizeMode="contain"
                  style={TrendingDesStyles.playTextImage}
                  source={
                    language === "en" ? TRENDING_DES_IMAGE.mapTextEN : TRENDING_DES_IMAGE.mapTextES
                  }
                />
                <Image
                  resizeMode="contain"
                  style={TrendingDesStyles.playIcon}
                  source={TRENDING_DES_IMAGE.mapIcon}
                />
              </View>
            </TouchableOpacity>
          </View>
        </Animated.View>
      </View>
    )
  }

  return (
    <View style={styles.discoverReelContainer}>
      <Heading25 style={styles.containerHeading}> {translation("HOME.TRENDING_CITIES")}</Heading25>
      <FlatList
        horizontal={true}
        showsHorizontalScrollIndicator={false}
        keyExtractor={(item, index) => `${index}`}
        data={[1]}
        contentContainerStyle={styles.flatListContainer}
        renderItem={renderItem}
      />
    </View>
  )
}

export default TrendingDestination
