import React from "react"
import { View, LogBox } from "react-native"
import { List } from "@components"
import PlaceItem from "./PlaceItem"
LogBox.ignoreLogs([
  "VirtualizedLists should never be nested", // TODO: Remove when fixed
])
interface Props {
  removePlace: (item: any) => void
  places: any
  onStartDateSelect: (date: string, index: number) => void
  onEndDateSelect: (date: string, index: number) => void
}

const PlacesList = ({ removePlace, places, onStartDateSelect, onEndDateSelect }: Props) => {
  const renderSeparator = () => {
    return <View style={{ height: 6, width: "100%" }}></View>
  }
  return (
    <View style={{ marginTop: 10 }}>
      <List
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}
        keyExtractor={(item, index) => `${index}`}
        contentContainerStyle={{ paddingHorizontal: 18 }}
        // style={{ flex: 1 }}
        data={places}
        renderItem={({ item, index }) => (
          <PlaceItem
            item={item}
            removePlace={() => removePlace(index)}
            onStartDateSelect={(date) => onStartDateSelect(date, index)}
            onEndDateSelect={(date) => onEndDateSelect(date, index)}
          />
        )}
        ItemSeparatorComponent={renderSeparator}
      />

      <View />
    </View>
  )
}

export default PlacesList
