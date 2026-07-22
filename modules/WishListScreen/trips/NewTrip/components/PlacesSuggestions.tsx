import React from "react"
import { View, LogBox, Text, Dimensions, TouchableOpacity } from "react-native"
import { List } from "@components"
import Theme from "@styles/Theme"

import { useSelector } from "react-redux"

LogBox.ignoreLogs([
  "VirtualizedLists should never be nested", // TODO: Remove when fixed
])

navigator.geolocation = require("@react-native-community/geolocation")
import { getHeight } from "@styles/responsive"
import { tripsSelectors } from "@redux/trips/TripsSelector"
import { UserSelector } from "@redux/user/UserSelector"

const { width } = Dimensions.get("window")

interface Props {}

const PlacesSuggestions = ({ onPress }) => {
  const destinations = useSelector(tripsSelectors.destinations)
  const language = useSelector(UserSelector.userLanguage)

  if (destinations?.length == 0) return null
  return (
    <View
      style={{
        alignSelf: "center",
        marginHorizontal: 18,
        maxHeight: getHeight(15),
        marginTop: 6,
        paddingHorizontal: 10,
        paddingTop: 5,
        borderRadius: 10,
        borderColor: Theme.ui.inputBorder,
        borderWidth: 1,
      }}
    >
      <List
        showsVerticalScrollIndicator={false}
        keyExtractor={(item, index) => `${index}`}
        data={destinations}
        contentContainerStyle={{ paddingBottom: 10, paddingHorizontal: 7, height: "auto" }}
        renderItem={({ item }) => (
          <TouchableOpacity
            onPress={() => onPress(item)}
            style={{ paddingVertical: 3, width: width - 36 }}
          >
            <Text>{language == "es" ? item?.spanish_name : item?.english_name}</Text>
          </TouchableOpacity>
        )}
      />
    </View>
  )
}

export default PlacesSuggestions
