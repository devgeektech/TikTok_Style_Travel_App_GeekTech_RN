import React, { FC, useEffect } from "react"

import { CountriesStyles as styles } from "@styles/CountriesStyles"
import { useNavigationState } from "@react-navigation/native"
import {
  Label12Bold,
  Label20Bold,
  AppIcon,
  Label15,
  CachedImage,
  CachedBackgroundImage,
} from "@components"
import { View, TouchableOpacity, ViewStyle, Linking } from "react-native"
import Theme from "@styles/Theme"
import NavigationService from "@navigation/NavigationService"
import { useDispatch, useSelector } from "react-redux"
import {
  resetRegions,
  resetCityPopularAttraction,
  getMinPrice,
  getBookingUrl,
  getPlaceSpotProfile,
} from "@redux/spotProfile/SpotProfileActions"
import { getApiToken, getPrices } from "@redux/user/UserActions"
import { useNavigation } from "@react-navigation/native"
import {
  getActivityAttractions,
  getSpotProfileContent,
  setMapPostContent,
} from "@redux/posts/PostActions"
import { useLanguageHelper } from "@helpers/LanguageHelper"
import { UserSelector } from "@redux/user/UserSelector"
import { airportSelectors } from "@redux/airports/AirportSelector"
import { spotProfileSelector } from "@redux/spotProfile/SpotProfileSlector"
import OverlaySpinner from "react-native-loading-spinner-overlay"
import moment from "moment"
import { postSelectors } from "@redux/posts/PostSelectors"
interface DiscoverHeaderProps {
  backgroundImage: string
  title: string
  countryName?: string
  regionName?: string
  countryNameStyle?: ViewStyle
  from: string
  reference_airport?: string
  params?: any
}

const Header: FC<DiscoverHeaderProps> = ({
  backgroundImage,
  title,
  countryName,
  regionName,
  from,
  reference_airport,
  params,
}) => {
  const dispatch = useDispatch()
  const navigation = useNavigation()
  const language = useSelector(UserSelector.userLanguage)
  const airportList = useSelector(airportSelectors.airportList)
  const minPrice = useSelector(spotProfileSelector.minPrice)
  const bookingData = useSelector(spotProfileSelector.bookingData)
  const link = useSelector(spotProfileSelector.link)
  const currentUser = useSelector(UserSelector.currentUser)
  const placeSpotProfile = useSelector(spotProfileSelector.placeSpotProfile)
  const mapCountryData = useSelector(postSelectors.mapPostContent)

  const previousRouteName = useNavigationState((state) =>
    state.routes[state.index - 1]?.name ? state.routes[state.index - 1].name : "None",
  )
  const currentRouteName = useNavigationState((state) =>
    state.routes[state.index]?.name ? state.routes[state.index].name : "None",
  )

  const { translation } = useLanguageHelper()

  const goToParentLocation = () => {
    if (params?.upperLevel) {
      const { upperLevel } = params
      if (upperLevel?.isProvince == true) {
        NavigationService.navigate("ProvinceScreen", {
          country: params.country || {},
          region: params.region || {},
          city: params.city,
          province: upperLevel.province,
          leftTitle:
            language == "es"
              ? upperLevel.province?.upperLevel?.region?.spanish_name
                ? upperLevel.province?.upperLevel?.region?.spanish_name
                : params.country?.spanish_name
              : upperLevel.province?.upperLevel?.region?.english_name
              ? upperLevel.province?.upperLevel?.region?.english_name
              : params.country?.english_name,
          reference_airport:
            upperLevel.province?.upperLevel?.region?.reference_airport ||
            params.country?.reference_airport,
          upperLevel: upperLevel.province?.upperLevel,
        })
      } else if (upperLevel?.isRegion == true) {
        NavigationService.navigate("RegionsScreen", {
          country: params.country || {},
          province: params.province || {},
          city: params.city,
          region: upperLevel.region,
          leftTitle: language == "es" ? params.country.spanish_name : params.country.english_name,
          reference_airport: params.country?.reference_airport,
          upperLevel: upperLevel.region?.upperLevel,
        })
      } else {
        viewParent()
      }
    } else {
      viewParent()
    }
  }
  const viewParent = () => {
    if (previousRouteName == "SpotProfileScreen") {
      NavigationService.navigate("SpotProfileScreen", { country: params.country })
    } else {
      if (currentRouteName == "CitiesScreen") {
        if (params?.province?.province_id !== null && params?.province?.province_id !== undefined) {
          NavigationService.navigate("ProvinceScreen", {
            country: params.country || {},
            province: params.province || {},
            city: params.city,
            region: params.region,
            leftTitle: language == "es" ? params.region.spanish_name : params.region.english_name,
            reference_airport: params.region?.reference_airport,
          })
        } else if (params?.region?.region_id !== null && params?.region?.region_id !== undefined) {
          NavigationService.navigate("RegionsScreen", {
            country: params.country || {},
            province: params.province || {},
            city: params.city,
            region: params.region,
            leftTitle: language == "es" ? params.country.spanish_name : params.country.english_name,
            reference_airport: params.country?.reference_airport,
          })
        } else {
          NavigationService.navigate("SpotProfileScreen", { country: params.country })
        }
      } else if (currentRouteName == "RegionsScreen") {
        NavigationService.navigate("SpotProfileScreen", { country: params.country })
      } else if (currentRouteName == "ProvinceScreen") {
        NavigationService.navigate("RegionsScreen", {
          country: params.country || {},
          province: params.province || {},
          city: params.city,
          region: params.region,
          leftTitle: language == "es" ? params.country.spanish_name : params.country.english_name,
          reference_airport: params.country?.reference_airport,
        })
      }
    }
  }
  const onPressPlay = () => {
    if (currentRouteName == "SpotProfileScreen") {
      dispatch(
        getSpotProfileContent({
          country_id: params.country?.country_id,
          onlyVertical: true,
          spotData: params?.country,
        }),
      )
    } else if (currentRouteName == "RegionsScreen") {
      dispatch(
        getSpotProfileContent({
          region_id: params.region?.region_id,
          onlyVertical: true,
          spotData: params?.region,
        }),
      )
    } else if (currentRouteName == "ProvinceScreen") {
      dispatch(
        getSpotProfileContent({
          province_id: params.province?.province_id,
          onlyVertical: true,
          spotData: params?.province,
        }),
      )
    } else if (currentRouteName == "CitiesScreen") {
      dispatch(
        getSpotProfileContent({
          city_id: params.city?.city_id,
          onlyVertical: true,
          spotData: params?.city,
        }),
      )
    }
  }

  const showComingSoonAlert = () => {
    alert("Coming soon")
  }

  useEffect(() => {
    const locale = language === "en" ? "en-US" : "es-ES"
    const airport_origin = airportList.find((a) => a.airport_id === currentUser?.airport_id)
    if (!airport_origin || !airport_origin?.country_id) {
      alert("Your current location is not set!")
    } else {
      dispatch(
        getMinPrice({
          country_id: params.country?.country_id,
          region_id: params.region?.region_id,
          province_id: params.province?.province_id,
          city_id: params.city?.city_id,
          country: airport_origin?.country.toLowerCase(), //country?.english_name,
          locale,
          outboundPartialDate: moment().format("YYYY-MM"),
          originPlace: `${airport_origin?.iata}-iata`,
          route: currentRouteName,
        }),
      )
    }
  }, [])

  const handleBooking = () => {
    const locale = language === "en" ? "en-US" : "es-ES"
    if (!bookingData.url_en) {
      return
    }
    if (language === "en") {
      Linking.openURL(bookingData.url_en)
    } else {
      Linking.openURL(bookingData.url_es)
    }
    return
    dispatch(
      getBookingUrl({
        country_id: params.country?.country_id,
        region_id: params.region?.region_id,
        province_id: params.province?.province_id,
        city_id: params.city?.city_id,
        locale,
        route: currentRouteName,
      }),
    )
  }

  const getBookingSymbol = () => {
    let month = parseInt(moment().format("M"))
    if (!bookingData.url_en) {
      return ""
    }
    if (month >= 3 && month <= 5) {
      if (!bookingData.symbol_mar_may) {
        return ""
      }
      return bookingData.symbol_mar_may.replace(/â‚¬/g, "€")
    } else if (month >= 6 && month <= 8) {
      if (!bookingData.symbol_jun_aug) {
        return ""
      }
      return bookingData.symbol_jun_aug.replace(/â‚¬/g, "€")
    } else if (month >= 9 && month <= 11) {
      if (!bookingData.symbol_set_nov) {
        return ""
      }
      return bookingData.symbol_set_nov.replace(/â‚¬/g, "€")
    } else {
      if (!bookingData.symbol_dec_feb) {
        return ""
      }
      return bookingData.symbol_dec_feb.replace(/â‚¬/g, "€")
    }
  }
  const getBookingPrice = () => {
    let month = parseInt(moment().format("M"))
    if (!bookingData.url_en) {
      return ""
    }
    if (month >= 3 && month <= 5) {
      if (!bookingData.price_mar_may) {
        return ""
      }
      return language === "en"
        ? bookingData.price_mar_may + " € per night"
        : bookingData.price_mar_may + " € por noche"
    } else if (month >= 6 && month <= 8) {
      if (!bookingData.price_jun_aug) {
        return ""
      }
      return language === "en"
        ? bookingData.price_jun_aug + " € per night"
        : bookingData.price_jun_aug + " € por noche"
    } else if (month >= 9 && month <= 11) {
      if (!bookingData.price_sep_nov) {
        return ""
      }
      return language === "en"
        ? bookingData.price_sep_nov + " € per night"
        : bookingData.price_sep_nov + " € por noche"
    } else {
      if (!bookingData.price_dec_feb) {
        return ""
      }
      return language === "en"
        ? bookingData.price_dec_feb + " € per night"
        : bookingData.price_dec_feb + " € por noche"
    }
  }

  const mapSpotView = () => {
    console.log("params>>>123", params)
    const name = language == "es" ? params.country.spanish_name : params.country.english_name

    if (currentRouteName == "SpotProfileScreen") {
      dispatch(setMapPostContent({ country_id: params.country?.country_id, onlyVertical: true }))
      let countryData = { ...params.country, country: params.country }
      NavigationService.navigate("SpotProfileCategoriesScreen", {
        spotProfile: countryData,
        isCity: false,
        city_id: 0,
      })
    } else if (currentRouteName == "RegionsScreen") {
      dispatch(setMapPostContent({ region_id: params.region?.region_id, onlyVertical: true }))
      let regionData = { ...params.region, region: params.region }
      NavigationService.navigate("SpotProfileCategoriesScreen", {
        spotProfile: regionData,
        isCity: false,
        city_id: 0,
      })
    } else if (currentRouteName == "ProvinceScreen") {
      dispatch(setMapPostContent({ province_id: params.province?.province_id, onlyVertical: true }))
      let provinceData = { ...params.province, province: params.province }
      NavigationService.navigate("SpotProfileCategoriesScreen", {
        spotProfile: provinceData,
        isCity: false,
        city_id: 0,
      })
    } else if (currentRouteName == "CitiesScreen") {
      dispatch(setMapPostContent({ city_id: params.city?.city_id, onlyVertical: true }))

      dispatch(getActivityAttractions(params.city?.city_id))
      let cityData = { ...params.city, city: params.city }
      NavigationService.navigate("SpotProfileCategoriesScreen", {
        spotProfile: cityData,
        isCity: params?.city ? true : false,
        city_id: params?.city?.city_id || 0,
      })
    }
  }

  return (
    <View style={styles.headerContainer}>
      <CachedBackgroundImage source={{ uri: backgroundImage }} style={styles.headerBackgroundImage}>
        <TouchableOpacity
          style={styles.playButton}
          activeOpacity={0.5}
          onPress={() => {
            onPressPlay()
          }}
        >
          <CachedImage
            source={require("@assets/images/PlayCircle.png")}
            style={{ width: 32, height: 32 }}
          />
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.headerBackButton}
          activeOpacity={0.7}
          onPress={() => {
            if (from == "countries") {
              dispatch(resetRegions())
            } else if (from == "cities") {
              dispatch(resetCityPopularAttraction())
            }

            navigation.goBack()
          }}
        >
          <AppIcon icon={{ name: "fa/angle-left", color: Theme.custom.white, size: 27 }} />
        </TouchableOpacity>
        {(!!countryName || !!regionName) && (
          <TouchableOpacity
            style={[styles.countryNameView]}
            activeOpacity={0.5}
            onPress={() => {
              console.log("Params", params)
              goToParentLocation()
            }}
          >
            <Label15 style={styles.countryName}>{countryName || regionName}</Label15>
          </TouchableOpacity>
        )}
        <View style={styles.countryNameContainer}>
          <TouchableOpacity
            style={styles.mapButton}
            activeOpacity={0.5}
            onPress={() => {
              mapSpotView()
            }}
          >
            <CachedImage
              source={require("@assets/images/newMapButton.png")}
              style={{ width: 32, height: 32 }}
            />
          </TouchableOpacity>
          <View style={styles.leftContainer}></View>
          <Label20Bold style={styles.title} numberOfLines={2}>
            {title}
          </Label20Bold>
          <View style={styles.rightContainer}></View>
        </View>
      </CachedBackgroundImage>
      <View style={styles.headerDetailContainer}>
        <TouchableOpacity
          activeOpacity={0.7}
          style={styles.headerItemContainer}
          onPress={() => {
            if (link.indexOf("https") > -1) {
              Linking.openURL(link)
            } else {
              alert("There is no any data!")
            }
          }}
        >
          <CachedImage
            source={
              language == "es"
                ? require("@assets/images/flights_ES.png")
                : require("@assets/images/flights_EN.png")
            }
            style={styles.detailImage}
          />
          <View style={styles.detailTextContainer}>
            <Label12Bold style={[styles.detailLabel, { textTransform: "uppercase" }]}>
              {translation("SPOTPROFILE.FROM")}
            </Label12Bold>
            <Label12Bold style={styles.detailLabel}>{minPrice}€</Label12Bold>
          </View>
        </TouchableOpacity>
        <TouchableOpacity
          activeOpacity={0.7}
          style={styles.headerItemContainer}
          onPress={handleBooking}
        >
          <CachedImage
            source={
              language == "es"
                ? require("@assets/images/hotels_ES.png")
                : require("@assets/images/hotels_EN.png")
            }
            style={styles.detailImage}
          />
          <View style={styles.detailTextContainer}>
            <Label12Bold style={[styles.detailLabel, { textTransform: "uppercase" }]}>
              {getBookingSymbol()}
            </Label12Bold>
            {/* <Label12Bold style={styles.detailLabel}>
              {getBookingPrice()}
            </Label12Bold> */}
          </View>
        </TouchableOpacity>
      </View>
    </View>
  )
}

export default Header
