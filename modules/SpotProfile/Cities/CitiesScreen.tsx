import React, { useEffect, useState } from "react"
import { CountriesStyles as styles } from "@styles/CountriesStyles"
import { AppStatuBar } from "@components/AppStatusBar"
import { AppState, ScrollView, View } from "react-native"
import Header from "../components/Header"
import OverlaySpinner from "react-native-loading-spinner-overlay"
import Theme from "@styles/Theme"
import TopTravelers from "../components/TopTravelers"
import PopularAttractions from "./components/PopularAttractions"
import TrendingNow from "@components/TrendingNow"
import { spotProfileSelector } from "@redux/spotProfile/SpotProfileSlector"
import { useSelector, useDispatch } from "react-redux"
import {
  getCitiesPopularTopAttractions,
  getCityTopTravellers,
  updateCitiesPopular,
} from "@redux/spotProfile/SpotProfileActions"
import { UserSelector } from "@redux/user/UserSelector"
import { postSelectors } from "@redux/posts/PostSelectors"
import { routesSelector } from "@redux/route/RoutesSelector"
import { getSpotImage, stopVideoTimeTracker } from "@helpers/UtilsHelper"
import { useLanguageHelper } from "@helpers/LanguageHelper"
import { useAmplitude } from "@hooks/useAmplitude"
import Activityes from "@components/Activityes"
import Restaurants from "@components/Restaurants"
const CitiesScreen = ({ route }) => {
  const { params } = route
  const dispatch = useDispatch()
  const [ampInstance] = useAmplitude()

  const travellersLoading = useSelector(spotProfileSelector.travellersLoading)
  const cityTopTravellers = useSelector(spotProfileSelector.cityTopTravellers)
  const searchLoading = useSelector(UserSelector.searchLoading)
  const loading = useSelector(UserSelector.loading)
  const trendingLoading = useSelector(postSelectors.trendingLoading)
  const bottomRouteName = useSelector(routesSelector.bottomRouteName)
  const wishlistCityTopTravellers = useSelector(spotProfileSelector.wishlistCityTopTravellers)
  const profileCityTopTravellers = useSelector(spotProfileSelector.profileCityTopTravellers)
  const user = useSelector(UserSelector.currentUser)
  const citiesPopularTopAttractionsList = useSelector(
    spotProfileSelector.citiesPopularTopAttractions,
  )
  const [activityData, setActivityData] = useState([])

  useEffect(() => {
    if (params?.city?.city_id) {
      dispatch(updateCitiesPopular(params.city.city_id))
      dispatch(getCityTopTravellers(params.city.city_id))
      dispatch(getCitiesPopularTopAttractions(params.city.city_id))
    }
  }, [params])

  useEffect(() => {
    AppState.addEventListener("change", onAppClose)

    return function cleanUp() {
      AppState.removeEventListener("change", onAppClose)
    }
  }, [])

  const onAppClose = (state) => {
    if (state === "background") {
      const time = stopVideoTimeTracker()
      ampInstance.logEvent("TIME_VIDEO", {
        Time: time,
        place_id: params.city.place_id,
        region_id: params.city.region_id,
        city_id: params.city.city_id,
        country_id: params.city.country_id,
        user_id: user.user_id,
        username: user.username,
        event_trigger_from: "Cities screen",
      })
    }
  }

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
          backgroundImage={getSpotImage(params.city)}
          regionName={params.leftTitle}
          title={params.city.spanish_name}
          countryNameStyle={styles.bottomStyle}
          from={"cities"}
          reference_airport={params.reference_airport}
          params={params}
        />
        <PopularAttractions params={params} />
        <TrendingNow
          title={translation("SPOTPROFILE.WHATTODO")}
          from={"cities"}
          city={params.city}
        />
        {params?.city?.city_id ? (
          <>
            {citiesPopularTopAttractionsList?.activities?.length !== 0 ? (
              <Activityes
                title={translation("SPOTPROFILE.ACTIVITIES")}
                data={citiesPopularTopAttractionsList?.activities || [{}, {}, {}, {}, {}]}
              />
            ) : (
              <View />
            )}
            {citiesPopularTopAttractionsList?.restaurants?.length !== 0 ? (
              <Restaurants
                title={translation("SPOTPROFILE.TOP_RESTAURANTS")}
                data={citiesPopularTopAttractionsList?.restaurants || [{}, {}, {}, {}, {}]}
              />
            ) : (
              <View />
            )}
            {citiesPopularTopAttractionsList?.hotels?.length !== 0 ? (
              <Restaurants
                title={translation("SPOTPROFILE.TOP_HOTELS")}
                data={citiesPopularTopAttractionsList?.hotels || [{}, {}, {}, {}, {}]}
                isHotel={true}
              />
            ) : (
              <View />
            )}
          </>
        ) : (
          <View />
        )}
        <TopTravelers
          data={
            bottomRouteName == "DiscoverStack"
              ? cityTopTravellers
              : bottomRouteName == "ProfileStack"
              ? profileCityTopTravellers
              : wishlistCityTopTravellers
          }
          from={"cities"}
          city={params.city}
        />
      </ScrollView>
    </View>
  )
}

export default CitiesScreen
