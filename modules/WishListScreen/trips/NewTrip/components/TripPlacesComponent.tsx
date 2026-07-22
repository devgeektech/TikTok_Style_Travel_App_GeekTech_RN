import React from "react"
import { View } from "react-native"
import { TripsStyles as styles } from "@styles/TripsStyles"
import { Input } from "@components"

import PlacesSuggestions from "./PlacesSuggestions"
import Headline from "./Headline"
import { useLanguageHelper } from "@helpers/LanguageHelper"
interface Props {
  whereGoing: string
  onSearchDestination: (text: string) => void
  places: any
  onPressPlace: (item: any) => void
}

const TripPlacesComponent = ({
  whereGoing = "",
  onSearchDestination,
  places = [],
  onPressPlace,
}: Props) => {
  const { translation } = useLanguageHelper()

  return (
    <View>
      <Headline
        text1={translation("NEWTRIP.WHERE_ARE_YOU_GOING")}
        text2={translation("NEWTRIP.CAN_BE_MORE")}
      />
      <View>
        <Input
          value={whereGoing}
          onChangeText={(text) => onSearchDestination(text)}
          placeholder={translation("NEWTRIP.WRITE_TRIP_DESTINATION")}
          containerStyle={styles.containerStyle}
          focusedStyle={styles.selectedBorder}
          inputStyle={{ height: 40, fontSize: 14, paddingVertical: 0 }}
          returnKeyType="done"
          showBorderStyleIfValue={true}
          length={places?.length}
        />
        {whereGoing?.length >= 3 && (
          <PlacesSuggestions
            onPress={(item) => {
              onPressPlace(item)
            }}
          />
        )}
      </View>
    </View>
  )
}

export default TripPlacesComponent
