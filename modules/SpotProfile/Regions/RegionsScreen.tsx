import React, { useEffect } from "react"
import { CountriesStyles as styles } from "@styles/CountriesStyles"
import { AppStatuBar } from "@components/AppStatusBar"
import { ScrollView, View } from "react-native"
import Header from "../components/Header"
import OverlaySpinner from "react-native-loading-spinner-overlay"
import Theme from "@styles/Theme"
import PopularDestinations from "../components/PopularDestinations"
import CountryRegions from "../components/CountryRegions"
import TopTravelers from "../components/TopTravelers"
import TrendingNow from "@components/TrendingNow"
import { useDispatch, useSelector } from "react-redux"
import { spotProfileSelector } from "@redux/spotProfile/SpotProfileSlector"
import { UserSelector } from "@redux/user/UserSelector"
import {
  getRegionsPopularDestinations,
  getRegionCountryRegions,
  getRegionTopTravellers,
  getCitiesPopularTopAttractions,
} from "@redux/spotProfile/SpotProfileActions"
import { postSelectors } from "@redux/posts/PostSelectors"
import { routesSelector } from "@redux/route/RoutesSelector"
import { getSpotImage } from "@helpers/UtilsHelper"
import { useLanguageHelper } from "@helpers/LanguageHelper"
import Activityes from "@components/Activityes"
import Restaurants from "@components/Restaurants"

const RegionsScreen = ({ route }) => {
  const { params } = route

  const regionsPopularDestinationsList = useSelector(
    spotProfileSelector.regionsPopularDestinationsList,
  )
  const dispatch = useDispatch()

  const countryRegionsLoading = useSelector(spotProfileSelector.countryRegionsLoading)
  const regionCountryRegionsList = useSelector(spotProfileSelector.regionCountryRegionsList)
  const regionsTopTravellers = useSelector(spotProfileSelector.regionTopTravellers)
  const travellersLoading = useSelector(spotProfileSelector.travellersLoading)
  const searchLoading = useSelector(UserSelector.searchLoading)
  const loading = useSelector(UserSelector.loading)
  const trendingLoading = useSelector(postSelectors.trendingLoading)
  const bottomRouteName = useSelector(routesSelector.bottomRouteName)

  const wishlistRegionsPopularDestinationsList = useSelector(
    spotProfileSelector.wishlistRegionPopularDestinationsList,
  )
  const wishlistRegionCountryRegionsList = useSelector(
    spotProfileSelector.wishlistRegionCountryRegionsList,
  )
  const wishlistRegionsTopTravellers = useSelector(spotProfileSelector.wishlistRegionTopTravellers)

  const profileRegionsPopularDestinationsList = useSelector(
    spotProfileSelector.profileRegionPopularDestinationsList,
  )
  const profileRegionCountryRegionsList = useSelector(
    spotProfileSelector.profileRegionCountryRegionsList,
  )
  const profileRegionsTopTravellers = useSelector(spotProfileSelector.profileRegionTopTravellers)
  const citiesPopularTopAttractionsList = useSelector(
    spotProfileSelector.citiesPopularTopAttractions,
  )

  useEffect(() => {
    if (params.region.region_id) {
      dispatch(getRegionsPopularDestinations(params.region.region_id))
      dispatch(getRegionCountryRegions(params.region.region_id))
      dispatch(getRegionTopTravellers(params.region.region_id))
    }
    if (params?.city?.city_id) {
      dispatch(getCitiesPopularTopAttractions(params.city.city_id))
    }
  }, [params])

  const { translation } = useLanguageHelper()
  const language = useSelector(UserSelector.userLanguage)

  return (
    <View style={styles.safeArea}>
      <AppStatuBar />
      <ScrollView
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
        contentContainerStyle={styles.contentContainerStyle}
      >
        <Header
          backgroundImage={getSpotImage(params.region)}
          title={language == "es" ? params.region.spanish_name : params.region.english_name}
          countryName={params.leftTitle}
          countryNameStyle={styles.bottomStyle}
          from={"regions"}
          reference_airport={params.reference_airport}
          params={params}
        />
        <PopularDestinations
          from={"regions"}
          country={params.country}
          region={params.region}
          data={
            bottomRouteName == "DiscoverStack"
              ? regionsPopularDestinationsList
              : bottomRouteName == "ProfileStack"
              ? profileRegionsPopularDestinationsList
              : wishlistRegionsPopularDestinationsList
          }
        />
        <CountryRegions
          from={"regions"}
          country={params.country}
          region={params.region}
          data={
            bottomRouteName == "DiscoverStack"
              ? regionCountryRegionsList
              : bottomRouteName == "ProfileStack"
              ? profileRegionCountryRegionsList
              : wishlistRegionCountryRegionsList
          }
        />
        <TrendingNow
          title={translation("SPOTPROFILE.WHATTODO")}
          from={"regions"}
          region={params.region}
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
              ? regionsTopTravellers
              : bottomRouteName == "ProfileStack"
              ? profileRegionsTopTravellers
              : wishlistRegionsTopTravellers
          }
          from={"regions"}
          region={params.region}
        />
      </ScrollView>
    </View>
  )
}

export default RegionsScreen
