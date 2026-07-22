import { View, FlatList } from "react-native"
import React from "react"
import { DiscoverStyles as styles } from "@styles/DiscoverStyles"
import { Label20Bold } from "@components/Text"
import RestaurantssItems from "./RestaurantsItems"
interface Props {
  title: string
  data?: any
  isHotel?: boolean
}

const Restaurants = ({ title, data, isHotel }: Props) => {
  const renderItem = ({ item, index }) => {
    return <RestaurantssItems item={item} index={index} isHotel={isHotel} />
  }
  return (
    <View style={[styles.trendingNowReelContainer]}>
      <Label20Bold style={styles.trendingTitle}>{title}</Label20Bold>
      <FlatList
        horizontal={true}
        showsHorizontalScrollIndicator={false}
        keyExtractor={(item, index) => `${index}`}
        data={data}
        contentContainerStyle={styles.flatListContainer}
        renderItem={renderItem}
      />
    </View>
  )
}

export default Restaurants
