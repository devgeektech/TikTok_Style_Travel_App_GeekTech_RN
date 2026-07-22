import React, { FC, useEffect } from "react"
import { CountriesStyles as styles } from "@styles/CountriesStyles"
import { Label20Bold } from "@components/Text"
import { View, FlatList } from "react-native"
import NavigationService from "@navigation/NavigationService"
import PopularDestinationItem from "./PopularDestinationItem"
import { useDispatch, useSelector } from "react-redux"
import { getSpotScreenName } from "@helpers/UtilsHelper"
import { getSpotProfileContent } from "@redux/posts/PostActions"
import { useLanguageHelper } from "@helpers/LanguageHelper"
import { UserSelector } from "@redux/user/UserSelector"

interface PopularDestinationsProps {
  from: string
  country: any
  data: any
  region?: any
  province?: any
}

const PopularDestinations: FC<PopularDestinationsProps> = ({
  from,
  country,
  region,
  province,
  data,
}) => {
  const dispatch = useDispatch()
  const language = useSelector(UserSelector.userLanguage)

  const getLeftTitle = (item) => {
    if (item?.upperLevel) {
      const { upperLevel } = item
      if (upperLevel?.isProvince == true) {
        return language == "es"
          ? upperLevel.province.spanish_name
          : upperLevel.province.english_name
      } else if (upperLevel?.isRegion == true) {
        return language == "es" ? upperLevel.region.spanish_name : upperLevel.region.english_name
      } else {
        return getCountryName()
      }
    } else {
      return getCountryName()
    }
  }
  const getCountryName = () => {
    switch (from) {
      case "countries":
        return language == "es" ? country.spanish_name : country.english_name
      case "regions":
        return language == "es" ? region.spanish_name : region.english_name
      case "provinces":
        return language == "es" ? province.spanish_name : province.english_name
      default:
        return "test"
    }
  }
  const getReferenceAirport = (item) => {
    switch (from) {
      case "countries":
        return item.reference_airport || country.reference_airport
      case "regions":
        return item.reference_airport || region.reference_airport || country.reference_airport
      case "provinces":
        return (
          item.reference_airport ||
          province.reference_airport ||
          region.reference_airport ||
          country.reference_airport
        )
      default:
        return "test"
    }
  }
  const onClick = (item) => {
    let screenName = getSpotScreenName(item)

    if (screenName == "CitiesScreen") {
      NavigationService.navigate("CitiesScreen", {
        country: country || {},
        city: item,
        region: region || {},
        province: province || {},
        leftTitle: getLeftTitle(item),
        reference_airport: getReferenceAirport(item),
        upperLevel: item.upperLevel,
      })
    } else if (screenName == "RegionsScreen") {
      NavigationService.navigate("RegionsScreen", {
        country: country || {},
        province: province || {},
        city: {},
        region: item,
        leftTitle: getLeftTitle(item),
        reference_airport: getReferenceAirport(item),
        upperLevel: item.upperLevel,
      })
    } else if (screenName == "ProvinceScreen") {
      NavigationService.navigate("ProvinceScreen", {
        country: country || {},
        region: region || {},
        city: {},
        province: item,
        leftTitle: getLeftTitle(item),
        reference_airport: getReferenceAirport(item),
        upperLevel: item.upperLevel,
      })
    } else if (screenName == "SpotScreen") {
      // console.log("screen name is ", screenName)
      // console.log("SpotScreen")
      // console.log("country ", country)
      // console.log("region", region)
      // console.log("province ", province)
      // console.log("item ", item)
      if (item?.city?.city_id !== null && item?.city?.city_id !== undefined) {
        NavigationService.navigate("CitiesScreen", {
          country: country || {},
          city: item.city,
          region: region || {},
          province: province || {},
          leftTitle: getLeftTitle(item.city),
          reference_airport: getReferenceAirport(item.city),
          upperLevel: item.city.upperLevel,
        })
      }
    }
  }

  const onPlayPress = (item) => {
    if (item?.is_region == true) {
      dispatch(
        getSpotProfileContent({ region_id: item.region_id, onlyVertical: true, spotData: item }),
      )
    } else if (item?.is_city == true) {
      dispatch(getSpotProfileContent({ city_id: item.city_id, onlyVertical: true, spotData: item }))
    } else if (item?.is_province == true) {
      dispatch(
        getSpotProfileContent({
          province_id: item.province_id,
          onlyVertical: true,
          spotData: item,
        }),
      )
    } else if (item?.is_spot == true) {
      dispatch(getSpotProfileContent({ spot_id: item.spot_id, onlyVertical: true, spotData: item }))
    }
  }
  const { translation } = useLanguageHelper()

  return (
    <>
      {data && data != "" ? (
        <View style={styles.reelContainer}>
          <Label20Bold style={styles.containerHeading}>
            {translation("SPOTPROFILE.POPULAR_PLACES")}
          </Label20Bold>
          <FlatList
            horizontal={true}
            showsHorizontalScrollIndicator={false}
            keyExtractor={(item, index) => `${index}`}
            data={data}
            contentContainerStyle={styles.flatListContainer}
            renderItem={({ item }) => (
              <PopularDestinationItem
                item={item}
                onPress={() => {
                  onClick(item)
                }}
                onPlayPress={() => {
                  onPlayPress(item)
                }}
              />
            )}
          />
        </View>
      ) : null}
    </>
  )
}

export default PopularDestinations
