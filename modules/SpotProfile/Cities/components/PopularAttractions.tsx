import React, { useEffect, useState } from "react"
import { CountriesStyles as styles } from "@styles/CountriesStyles"
import { Label16Bold } from "@components/Text"
import { View, FlatList } from "react-native"
import PopularAttractionItem from "./PopularAttractionItem"
import { useSelector, useDispatch } from "react-redux"
import { getCitiesPopularAttractions } from "@redux/spotProfile/SpotProfileActions"
import { spotProfileSelector } from "@redux/spotProfile/SpotProfileSlector"
import { routesSelector } from "@redux/route/RoutesSelector"
import { useLanguageHelper } from "@helpers/LanguageHelper"

const PopularAttractions = ({ params }) => {
  const citiesPopularAttractionsList = useSelector(spotProfileSelector.citiesPopularAttractionsList)
  const wishlistCitiesPopularAttractionsList = useSelector(
    spotProfileSelector.wishlistCitiesPopularAttractionsList,
  )
  const profileCitiesPopularAttractionsList = useSelector(
    spotProfileSelector.profileCitiesPopularAttractionsList,
  )
  const bottomRouteName = useSelector(routesSelector.bottomRouteName)
  const dispatch = useDispatch()
  useEffect(() => {
    if (params.city.city_id) {
      dispatch(getCitiesPopularAttractions(params))
    }
  }, [params])

  const { translation } = useLanguageHelper()

  return (
    <View style={styles.reelContainer}>
      <Label16Bold style={styles.containerHeading}>
        {translation("SPOTPROFILE.POPULAR_ATTRACTIONS")}
      </Label16Bold>
      <FlatList
        horizontal={true}
        showsHorizontalScrollIndicator={false}
        keyExtractor={(item, index) => `${index}`}
        data={
          bottomRouteName == "DiscoverStack"
            ? citiesPopularAttractionsList
            : bottomRouteName == "ProfileStack"
            ? profileCitiesPopularAttractionsList
            : wishlistCitiesPopularAttractionsList
        }
        contentContainerStyle={styles.flatListContainer}
        renderItem={({ item }) => <PopularAttractionItem item={item} />}
      />
    </View>
  )
}

export default PopularAttractions
