import React from "react"
import { View, FlatList, ScrollView } from "react-native"
import { TripsStyles as styles } from "@styles/TripsStyles"
import TravellerItem from "./TravellerItem"
import { Label22Bold } from "@components/Text"
import AddTravellerButton from "./AddTravellerButton"
import NavigationService from "@navigation/NavigationService"
import { useLanguageHelper } from "@helpers/LanguageHelper"

interface Props {
  travellers: any
}

const TripTravellers = ({ travellers }: Props) => {
  const { translation } = useLanguageHelper()

  const renderSeparator = () => {
    return <View style={{ height: "100%", width: 23 }}></View>
  }
  return (
    <View style={styles.travellersView}>
      <Label22Bold style={styles.travelerContainerTitle}>
        {translation("NEWTRIP.TRAVELLERS")}
      </Label22Bold>
      <ScrollView horizontal showsHorizontalScrollIndicator={false}>
        <AddTravellerButton
          onPress={() => {
            NavigationService.navigate("NewTripScreen", { update: true })
          }}
        />
        <FlatList
          keyboardShouldPersistTaps="handled"
          horizontal={true}
          showsHorizontalScrollIndicator={false}
          keyExtractor={(item, index) => `${index}`}
          contentContainerStyle={styles.travellersContentContainerStyle}
          style={{ flex: 1 }}
          data={travellers}
          renderItem={({ item }) => <TravellerItem item={item} />}
          ItemSeparatorComponent={renderSeparator}
        />
      </ScrollView>
    </View>
  )
}

export default TripTravellers
