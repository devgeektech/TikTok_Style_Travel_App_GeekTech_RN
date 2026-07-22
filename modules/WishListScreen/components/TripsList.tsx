import React from "react"
import { View, FlatList, ScrollView, Alert } from "react-native"
import { WishListStyles as styles } from "@styles/WishListStyles"
import TripItem from "./TripItem"
import AddTripButton from "./AddTripButton"
import NavigationService from "@navigation/NavigationService"
import { useDispatch } from "react-redux"
import { deleteTrip, getTrip } from "@redux/trips/TripsActions"
import { useLanguageHelper } from "@helpers/LanguageHelper"
interface Props {
  trips: any
  isEditing: boolean
}

const TripsList = ({ trips, isEditing }: Props) => {
  const dispatch = useDispatch()
  const { translation } = useLanguageHelper()

  const deleteTripItem = (item) => {
    Alert.alert(translation("GENERAL.AREYOUSURE"), ``, [
      {
        text: translation("GENERAL.CANCEL"),
        onPress: () => console.log("Cancel Pressed"),
        style: "cancel",
      },
      {
        text: translation("GENERAL.DELETE"),
        onPress: () => dispatch(deleteTrip(item)),
        style: "destructive",
      },
    ])
  }

  const renderSeparator = () => {
    return <View style={styles.tripSeparator}></View>
  }
  return (
    <View style={styles.tripsContainer}>
      <ScrollView horizontal showsHorizontalScrollIndicator={false}>
        <AddTripButton
          onPress={() => {
            NavigationService.navigate("NewTripScreen")
          }}
        />
        <FlatList
          keyboardShouldPersistTaps="handled"
          horizontal={true}
          showsHorizontalScrollIndicator={false}
          keyExtractor={(item, index) => `${index}`}
          contentContainerStyle={styles.tripsContentContainerStyle}
          style={{ flex: 1 }}
          data={trips}
          renderItem={({ item }) => (
            <TripItem
              item={item}
              onPress={() => {
                if (!isEditing) {
                  dispatch(getTrip({ trip_id: item?.trip_id, shouldNavigate: true }))
                }
              }}
              isEditing={isEditing}
              onPressDelete={() => deleteTripItem(item)}
            />
          )}
          ItemSeparatorComponent={renderSeparator}
        />
      </ScrollView>
    </View>
  )
}

export default TripsList
