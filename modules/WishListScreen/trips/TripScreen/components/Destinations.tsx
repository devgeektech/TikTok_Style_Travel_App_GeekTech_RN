import React from "react"
import { View, FlatList } from "react-native"
import DestinationItem from "./DestinationItem"

interface Props {
  destinations: any
  selectedDestination: any
  onClickDestination: (d) => void
}

const Destinations = ({ destinations, selectedDestination, onClickDestination }: Props) => {
  const renderSeparator = () => {
    return <View style={{ height: "100%", width: 36 }}></View>
  }
  const getData = (destinations) => {
    let data = [...destinations, { isButton: true }]
    return data
  }
  return (
    <View style={{ height: 75, width: "100%" }}>
      <FlatList
        keyboardShouldPersistTaps="handled"
        horizontal={true}
        showsHorizontalScrollIndicator={false}
        keyExtractor={(item, index) => `${index}`}
        contentContainerStyle={{ paddingHorizontal: 16 }}
        style={{ flex: 1 }}
        data={getData(destinations)}
        renderItem={({ item }) => (
          <DestinationItem
            item={item}
            selectedDestination={selectedDestination}
            onClickDestination={onClickDestination}
          />
        )}
        ItemSeparatorComponent={renderSeparator}
      />
    </View>
  )
}

export default Destinations
