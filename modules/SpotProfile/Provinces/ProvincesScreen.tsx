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
import {
  getProvincePopularDestinations,
  getProvinceCountryRegions,
  getProvinceTopTravellers,
  getCitiesPopularTopAttractions,
} from "@redux/spotProfile/SpotProfileActions"
import { getSpotImage } from "@helpers/UtilsHelper"
import { UserSelector } from "@redux/user/UserSelector"
import { postSelectors } from "@redux/posts/PostSelectors"
import { routesSelector } from "@redux/route/RoutesSelector"
import { useLanguageHelper } from "@helpers/LanguageHelper"
import Activityes from "@components/Activityes"
import Restaurants from "@components/Restaurants"

const RegionsScreen = ({ route }) => {
  const { params } = route

  const provincePopularDestinationsList = useSelector(
    spotProfileSelector.provincePopularDestinationsList,
  )
  const dispatch = useDispatch()

  const countryRegionsLoading = useSelector(spotProfileSelector.countryRegionsLoading)
  const travellersLoading = useSelector(spotProfileSelector.travellersLoading)
  const provinceCountryRegionsList = useSelector(spotProfileSelector.provinceCountryRegionsList)
  const provinceTopTravellers = useSelector(spotProfileSelector.provinceTopTravellers)
  const searchLoading = useSelector(UserSelector.searchLoading)
  const loading = useSelector(UserSelector.loading)
  const trendingLoading = useSelector(postSelectors.trendingLoading)
  const bottomRouteName = useSelector(routesSelector.bottomRouteName)

  const wishlistProvincePopularDestinationsList = useSelector(
    spotProfileSelector.wishlistProvincePopularDestinationsList,
  )
  const wishlistProvinceCountryRegionsList = useSelector(
    spotProfileSelector.wishlistProvinceCountryRegionsList,
  )
  const wishlistProvinceTopTravellers = useSelector(
    spotProfileSelector.wishlistProvinceTopTravellers,
  )

  const profileProvincePopularDestinationsList = useSelector(
    spotProfileSelector.profileProvincePopularDestinationsList,
  )
  const profileProvinceCountryRegionsList = useSelector(
    spotProfileSelector.profileProvinceCountryRegionsList,
  )
  const profileProvinceTopTravellers = useSelector(spotProfileSelector.profileProvinceTopTravellers)
  const citiesPopularTopAttractionsList = useSelector(
    spotProfileSelector.citiesPopularTopAttractions,
  )

  useEffect(() => {
    if (params.province.province_id) {
      dispatch(getProvincePopularDestinations(params.province.province_id))
      dispatch(getProvinceCountryRegions(params.province.province_id))
      dispatch(getProvinceTopTravellers(params.province.province_id))
    }
    if (params?.city?.city_id) {
      dispatch(getCitiesPopularTopAttractions(params.city.city_id))
    }
  }, [params])

  const { translation } = useLanguageHelper()
  const language = useSelector(UserSelector.userLanguage)

  console.log("ProvincesScreen>>>", params)

  return (
    <View style={styles.safeArea}>
      <AppStatuBar />
      <ScrollView
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
        contentContainerStyle={styles.contentContainerStyle}
      >
        <Header
          backgroundImage={getSpotImage(params.province)}
          title={language == "es" ? params.province.spanish_name : params.province.english_name}
          countryName={params.leftTitle}
          countryNameStyle={styles.bottomStyle}
          from={"provinces"}
          reference_airport={params.reference_airport}
          params={params}
        />
        <PopularDestinations
          from={"provinces"}
          country={params.country}
          region={params.region}
          province={params.province}
          data={
            bottomRouteName == "DiscoverStack"
              ? provincePopularDestinationsList
              : bottomRouteName == "ProfileStack"
              ? profileProvincePopularDestinationsList
              : wishlistProvincePopularDestinationsList
          }
        />
        <CountryRegions
          from={"provinces"}
          country={params.country}
          province={params.province}
          region={params.region}
          data={
            bottomRouteName == "DiscoverStack"
              ? provinceCountryRegionsList
              : bottomRouteName == "ProfileStack"
              ? profileProvinceCountryRegionsList
              : wishlistProvinceCountryRegionsList
          }
        />
        <TrendingNow
          title={translation("SPOTPROFILE.WHATTODO")}
          from={"provinces"}
          province={params.province}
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
              ? provinceTopTravellers
              : bottomRouteName == "ProfileStack"
              ? profileProvinceTopTravellers
              : wishlistProvinceTopTravellers
          }
          from={"provinces"}
          province={params.province}
        />
      </ScrollView>
    </View>
  )
}

export default RegionsScreen
