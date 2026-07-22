import React, { useState, useEffect } from "react"
import { CountriesStyles as styles } from "@styles/CountriesStyles"
import { AppStatuBar } from "@components/AppStatusBar"
import { ScrollView, View, Text } from "react-native"
import Header from "./components/Header"
import OverlaySpinner from "react-native-loading-spinner-overlay"
import Theme from "@styles/Theme"
import PopularDestinations from "./components/PopularDestinations"
import CountryRegions from "./components/CountryRegions"
import TopTravelers from "./components/TopTravelers"
import TrendingNow from "@components/TrendingNow"
import { spotProfileSelector } from "@redux/spotProfile/SpotProfileSlector"
import { useSelector, useDispatch } from "react-redux"
import { UserSelector } from "@redux/user/UserSelector"
import { postSelectors } from "@redux/posts/PostSelectors"
import { routesSelector } from "@redux/route/RoutesSelector"

import {
  getCitiesPopularTopAttractions,
  getCountriesPopularDestinations,
  getCountryCountryRegions,
  getCountryTopTravellers,
} from "@redux/spotProfile/SpotProfileActions"
import { useLanguageHelper } from "@helpers/LanguageHelper"
import Activityes from "@components/Activityes"
import Restaurants from "@components/Restaurants"

const SpotProfileScreen = ({ route }) => {
  const { params } = route
  const spotProfileLoading = useSelector(spotProfileSelector.spotProfileLoading)
  const countryRegionsLoading = useSelector(spotProfileSelector.countryRegionsLoading)
  const travellersLoading = useSelector(spotProfileSelector.travellersLoading)
  const searchLoading = useSelector(UserSelector.searchLoading)
  const loading = useSelector(UserSelector.loading)
  const trendingLoading = useSelector(postSelectors.trendingLoading)
  const bottomRouteName = useSelector(routesSelector.bottomRouteName)
  const language = useSelector(UserSelector.userLanguage)

  const countryPopularDestinationList = useSelector(
    spotProfileSelector.countriesPopularDestinationsList,
  )
  const countryCountryRegionsList = useSelector(spotProfileSelector.countryCountryRegionsList)
  const countryTopTravellers = useSelector(spotProfileSelector.countryTopTravellers)

  const wishlistCountriesPopularDestinationsList = useSelector(
    spotProfileSelector.wishlistCountriesPopularDestinationsList,
  )
  const wishlistCountryCountryRegionsList = useSelector(
    spotProfileSelector.wishlistCountryCountryRegionsList,
  )
  const wishlistCountryTopTravellers = useSelector(spotProfileSelector.wishlistCountryTopTravellers)

  const profileCountriesPopularDestinationsList = useSelector(
    spotProfileSelector.profileCountriesPopularDestinationsList,
  )
  const profileCountryCountryRegionsList = useSelector(
    spotProfileSelector.profileCountryCountryRegionsList,
  )
  const profileCountryTopTravellers = useSelector(spotProfileSelector.profileCountryTopTravellers)
  const citiesPopularTopAttractionsList = useSelector(
    spotProfileSelector.citiesPopularTopAttractions,
  )

  const dispatch = useDispatch()
  const DEFAULT_IMAGE =
    "https://cdn.britannica.com/98/175498-050-97BD7DE6/Alhambra-Granada-Spain.jpg"
  useEffect(() => {
    if (params.country.country_id) {
      dispatch(getCountriesPopularDestinations(params.country.country_id))
      dispatch(getCountryCountryRegions(params.country.country_id))
      dispatch(getCountryTopTravellers(params.country.country_id))
    }
    if (params?.city?.city_id) {
      dispatch(getCitiesPopularTopAttractions(params.city.city_id))
    }
  }, [params])

  const { translation } = useLanguageHelper()

  return (
    <View style={styles.safeArea}>
      <AppStatuBar />
      <ScrollView
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
        contentContainerStyle={styles.contentContainerStyle}
      >
        <Header
          from={"countries"}
          backgroundImage={params.country?.spot_image || DEFAULT_IMAGE}
          title={language == "es" ? params.country?.spanish_name : params.country?.english_name}
          reference_airport={params.country?.reference_airport || ""}
          params={params}
        />

        <PopularDestinations
          from={"countries"}
          country={params.country}
          data={
            bottomRouteName == "DiscoverStack"
              ? countryPopularDestinationList
              : bottomRouteName == "ProfileStack"
              ? profileCountriesPopularDestinationsList
              : wishlistCountriesPopularDestinationsList
          }
        />

        <CountryRegions
          from={"countries"}
          country={params.country}
          data={
            bottomRouteName == "DiscoverStack"
              ? countryCountryRegionsList
              : bottomRouteName == "ProfileStack"
              ? profileCountryCountryRegionsList
              : wishlistCountryCountryRegionsList
          }
        />
        <TrendingNow
          title={translation("SPOTPROFILE.WHATTODO")}
          from={"countries"}
          country={params.country}
        />
        {params?.city?.city_id ? (
          <>
            <Activityes title={translation("SPOTPROFILE.ACTIVITIES")} data={[{}, {}, {}, {}, {}]} />
            <Restaurants
              title={translation("SPOTPROFILE.TOP_RESTAURANTS")}
              data={[{}, {}, {}, {}, {}]}
            />
            <Restaurants
              title={translation("SPOTPROFILE.TOP_HOTELS")}
              data={[{}, {}, {}, {}, {}]}
              isHotel={true}
            />
          </>
        ) : (
          <View />
        )}

        <TopTravelers
          data={
            bottomRouteName == "DiscoverStack"
              ? countryTopTravellers
              : bottomRouteName == "ProfileStack"
              ? profileCountryTopTravellers
              : wishlistCountryTopTravellers
          }
          from={"countries"}
          country={params.country}
        />
      </ScrollView>
    </View>
  )
}

export default SpotProfileScreen
