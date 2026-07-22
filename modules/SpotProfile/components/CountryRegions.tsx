import React, { FC, useEffect } from "react"
import { CountriesStyles as styles } from "@styles/CountriesStyles"
import { Label20Bold } from "@components/Text"
import { View, FlatList } from "react-native"
import NavigationService from "@navigation/NavigationService"
import ListItem from "./ListItem"

import { getSpotScreenName } from "@helpers/UtilsHelper"
import { useLanguageHelper } from "@helpers/LanguageHelper"
import { useSelector } from "react-redux"
import { UserSelector } from "@redux/user/UserSelector"
interface CountryRegionsProps {
  from: string
  country?: any
  region?: any
  province?: any
  data: any
}

const CountryRegions: FC<CountryRegionsProps> = ({ from, country, region, province, data }) => {
  const language = useSelector(UserSelector.userLanguage)

  const getLeftTitle = () => {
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
  const { translation } = useLanguageHelper()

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

  const getReelTitle = (from) => {
    switch (from) {
      case "countries":
        return translation("SPOTPROFILE.COUNTRY_REGIONS")
      case "regions":
        return translation("SPOTPROFILE.REGION_AREAS")
      case "provinces":
        return translation("SPOTPROFILE.CITIES&VILLAGES")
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
        leftTitle: getLeftTitle(),
        reference_airport: getReferenceAirport(item),
      })
    } else if (screenName == "RegionsScreen") {
      NavigationService.navigate("RegionsScreen", {
        country: country || {},
        province: province || {},
        city: {},
        region: item,
        leftTitle: getLeftTitle(),
        reference_airport: getReferenceAirport(item),
      })
    } else if (screenName == "ProvinceScreen") {
      NavigationService.navigate("ProvinceScreen", {
        country: country || {},
        region: region || {},
        city: {},
        province: item,
        leftTitle: getLeftTitle(),
        reference_airport: getReferenceAirport(item),
      })
    }
  }

  return (
    <>
      {data && data != "" ? (
        <View style={styles.reelContainer}>
          <Label20Bold style={styles.containerHeading}>{getReelTitle(from)}</Label20Bold>
          <FlatList
            horizontal={true}
            showsHorizontalScrollIndicator={false}
            keyExtractor={(item, index) => `${index}`}
            data={data}
            contentContainerStyle={styles.flatListContainer}
            renderItem={({ item }) => (
              <ListItem
                item={item}
                onPress={() => {
                  onClick(item)
                }}
              />
            )}
          />
        </View>
      ) : null}
    </>
  )
}

export default CountryRegions
