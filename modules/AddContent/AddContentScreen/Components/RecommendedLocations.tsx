import Theme from "@styles/Theme"
import React from "react"
import { View, FlatList, StyleSheet, TouchableOpacity } from "react-native"
import { Label17Bold } from "@components/Text"

interface Props {
  data: any
  onPress: (item: any) => void
}

const RecommendedLocations = ({ data, onPress }: Props) => {
  const renderSeparator = () => {
    return <View style={styles.divider}></View>
  }
  return (
    <FlatList
      keyboardShouldPersistTaps="handled"
      horizontal={true}
      showsHorizontalScrollIndicator={false}
      keyExtractor={(item, index) => `${index}`}
      contentContainerStyle={styles.container}
      style={{ flex: 1, marginVertical: 10 }}
      data={data}
      renderItem={({ item }) => (
        <TouchableOpacity onPress={() => onPress(item)} style={styles.button}>
          <Label17Bold style={styles.title}>{item?.name}</Label17Bold>
        </TouchableOpacity>
      )}
      ItemSeparatorComponent={renderSeparator}
    />
  )
}

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: 5,
  },
  button: {
    justifyContent: "center",
    alignItems: "center",
    paddingHorizontal: 5,
    paddingVertical: 4,
    borderRadius: 8,
    backgroundColor: Theme.brand.primary,
  },
  title: {
    color: Theme.custom.black,
  },
  divider: { height: "100%", width: 5 },
})

export default RecommendedLocations
