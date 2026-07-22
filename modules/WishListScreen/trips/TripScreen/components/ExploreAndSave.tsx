import React, { useState, useEffect } from "react"
import { View, TouchableOpacity, Linking } from "react-native"
import { TripsStyles as styles } from "@styles/TripsStyles"
import { Label22Bold, Label13Bold, Label12Bold } from "@components/Text"

import NavigationService from "@navigation/NavigationService"

import { CachedBackgroundImage, CachedImage } from "@components"
const INFO_IMAGE = require("@assets/images/info.png")
import { PlayButton } from "@components/PlayButton"
import { getDiscoverImage } from "@helpers/UtilsHelper"
import { getSpotProfileContent } from "@redux/posts/PostActions"
import { useDispatch, useSelector } from "react-redux"
import { useLanguageHelper } from "@helpers/LanguageHelper"
import { UserSelector } from "@redux/user/UserSelector"
import { airportSelectors } from "@redux/airports/AirportSelector"
import { getGoLink } from "@redux/user/UserActions"
interface Props {
  destination: any
}

const ExploreAndSave = ({ destination }: Props) => {
  const [image, setImage] = useState("")
  const dispatch = useDispatch()
  const { translation } = useLanguageHelper()
  const language = useSelector(UserSelector.userLanguage)
  const airportList = useSelector(airportSelectors.airportList)
  const user = useSelector(UserSelector.currentUser)

  useEffect(() => {
    if (destination?.place) {
      setItemImage()
    }
  }, [destination])
  const setItemImage = () => {
    if (destination?.place) {
      setImage(getDiscoverImage(destination?.place))
    }
  }

  const onPlayPress = () => {
    if (destination?.place?.is_country == true) {
      dispatch(
        getSpotProfileContent({
          country_id: destination?.place?.country_id,
          onlyVertical: true,
          spotData: destination,
        }),
      )
    } else if (destination?.place?.is_region == true) {
      dispatch(
        getSpotProfileContent({
          region_id: destination?.place?.region_id,
          onlyVertical: true,
          spotData: destination,
        }),
      )
    } else if (destination?.place?.is_city == true) {
      dispatch(
        getSpotProfileContent({
          city_id: destination?.place?.city_id,
          onlyVertical: true,
          spotData: destination,
        }),
      )
    } else if (destination?.place?.is_province == true) {
      dispatch(
        getSpotProfileContent({
          city_id: destination?.place?.province_id,
          onlyVertical: true,
          spotData: destination,
        }),
      )
    }
  }

  const getReferenceAirport = (destination) => {
    if (destination?.place?.is_province == true) {
      return (
        destination?.place?.reference_airport ||
        destination?.place?.region?.reference_airport ||
        destination?.place?.country?.reference_airport ||
        ""
      )
    } else if (destination?.place?.is_region == true) {
      return (
        destination?.place?.reference_airport ||
        destination?.place?.country?.reference_airport ||
        ""
      )
    } else if (destination?.place?.is_country == true) {
      return destination?.place?.reference_airport || ""
    } else if (destination?.place?.is_city == true) {
      return (
        destination?.place?.reference_airport ||
        destination?.place?.region?.reference_airport ||
        destination?.place?.province?.reference_airport ||
        destination?.place?.country?.reference_airport ||
        ""
      )
    }
  }
  const onInfoPress = () => {
    if (destination?.place?.is_country == true) {
      NavigationService.navigate("SpotProfileScreen", {
        country: destination?.place,
      })
    } else if (destination?.place?.is_region == true) {
      NavigationService.navigate("RegionsScreen", {
        country: destination?.place,
        province: {},
        city: {},
        region: destination?.place,
        leftTitle:
          language == "es"
            ? destination?.place?.country?.spanish_name
            : destination?.place?.country?.english_name,
        reference_airport: destination?.place?.country?.reference_airport,
        upperLevel: destination?.place?.country,
      })
    } else if (destination?.place?.is_city == true) {
      NavigationService.navigate("CitiesScreen", {
        country: destination?.place?.country || {},
        city: destination?.place,
        region: destination?.place?.region || {},
        province: destination?.place?.province || {},
        leftTitle:
          language == "es"
            ? destination?.place?.region?.spanish_name
            : destination?.place?.region?.english_name,
        reference_airport: destination?.place?.city?.reference_airport,
        upperLevel: destination?.place?.region,
      })
    }
  }

  const handleClickFlight = (type) => {
    const locale = language === "en" ? "en-US" : "es-ES"
    const airport_origin = airportList.find((a) => a.airport_id === user?.airport_id)
    if (!airport_origin) {
      alert("Your current location is not set!")
    } else {
      dispatch(
        getGoLink({
          locale,
          google_id: destination?.place?.google_id,
          originPlace: `${airport_origin?.iata}-iata`,
          type,
        }),
      )
    }
  }

  return (
    <View style={styles.exploreAndSaveContainer}>
      <Label22Bold style={styles.exploreAndSaveTitle}>
        {translation("NEWTRIP.EXPLORE_SAVE")}
      </Label22Bold>
      <View style={styles.exploreAndSaveDataView}>
        <View style={{ flex: 1 }}>
          <TouchableOpacity
            onPress={() => {
              onPlayPress()
            }}
            activeOpacity={0.5}
          >
            <CachedBackgroundImage
              source={{
                uri: image,
              }}
              style={styles.exploreAndSaveImage}
              imageStyle={styles.exploreAndSaveImageBorder}
            >
              <PlayButton
                onPress={() => {
                  onPlayPress()
                }}
                style={styles.exploreAndSaveImagePlayButton}
                size={15}
              />
            </CachedBackgroundImage>
          </TouchableOpacity>
          <TouchableOpacity
            style={styles.exploreAndSaveImageInfoButton}
            onPress={() => {
              onInfoPress()
            }}
          >
            <CachedImage source={INFO_IMAGE} style={styles.exploreAndSaveImageInfoImage} />
          </TouchableOpacity>
        </View>
        <View style={styles.exploreAndSaveDetailView}>
          <TouchableOpacity activeOpacity={0.7} onPress={() => handleClickFlight("hotel")}>
            <View style={styles.detailLeftView}>
              <CachedImage
                source={
                  language == "es"
                    ? require("@assets/images/hotels_ES.png")
                    : require("@assets/images/hotels_EN.png")
                }
                style={styles.hotelImage}
              />
              <View style={styles.detailView}>
                <Label13Bold style={styles.detailText}> {translation("NEWTRIP.CHECK")}</Label13Bold>
                <Label12Bold style={styles.detailText}>
                  {" "}
                  {translation("NEWTRIP.HOTELS")}
                </Label12Bold>
              </View>
            </View>
          </TouchableOpacity>
          <TouchableOpacity activeOpacity={0.7} onPress={() => handleClickFlight("go")}>
            <View style={styles.detailRightView}>
              <CachedImage
                source={
                  language == "es"
                    ? require("@assets/images/flights_ES.png")
                    : require("@assets/images/flights_EN.png")
                }
                style={styles.hotelImage}
              />
              <View style={styles.detailView}>
                <Label12Bold style={styles.detailText}> {translation("NEWTRIP.CHECK")}</Label12Bold>
                <Label13Bold style={styles.detailText}>
                  {translation("NEWTRIP.FLIGHTS")}
                </Label13Bold>
              </View>
            </View>
          </TouchableOpacity>
        </View>
      </View>
    </View>
  )
}

export default ExploreAndSave
