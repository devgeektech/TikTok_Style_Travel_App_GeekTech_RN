import React, { useMemo } from "react"
import { View, Text } from "react-native"
import { MyPassportStyles as styles } from "@styles/MyPassportStyles"
import { CachedImage } from "@components/CachedImage"
import { translateContinentName } from "@helpers/UtilsHelper"

const ContinentList = ({ continents, UserCountries }: any) => {
  const userContinents = useMemo(
    () =>
      UserCountries[0]?.passport_countries?.map((item) => {
        return item?.continent_id
      }),
    [UserCountries],
  )

  return (
    <>
      <View style={styles.continentListContainer}>
        {continents &&
          continents.map((item, index) => {
            if (item.name !== "National" && index < 5) {
              return (
                <View
                  key={item.image}
                  style={{
                    opacity: !userContinents
                      ? 0.5
                      : userContinents.some((x) => x === item.continent_id)
                      ? 1
                      : 0.5,
                  }}
                >
                  <View style={styles.continentListImageView}>
                    <CachedImage
                      source={{ uri: item.image }}
                      style={styles.continentListImage}
                      resizeMode="contain"
                    />
                    <Text style={styles.continentListText}>
                      {translateContinentName(item.name)}
                    </Text>
                  </View>
                </View>
              )
            }
          })}
      </View>
      <View style={styles.continentListContainer2}>
        {continents &&
          continents.map((item, index) => {
            if (item.name !== "National" && index >= 5) {
              return (
                <View
                  key={item.image}
                  style={{
                    opacity: !userContinents
                      ? 0.5
                      : userContinents.some((x) => x === item.continent_id)
                      ? 1
                      : 0.5,
                  }}
                >
                  <View style={styles.continentListImageView}>
                    <CachedImage
                      source={{ uri: item.image }}
                      style={styles.continentListImage}
                      resizeMode="contain"
                    />
                    <Text style={styles.continentListText}>
                      {translateContinentName(item.name)}
                    </Text>
                  </View>
                </View>
              )
            }
          })}
      </View>
    </>
  )
}

export default ContinentList
