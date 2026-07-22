import { View, FlatList } from "react-native"
import React from "react"
import { DiscoverStyles as styles } from "@styles/DiscoverStyles"
import { Label20Bold } from "@components/Text"
import ActivityesItems from "./ActivityesItems"
import { useSelector } from "react-redux"
import { UserSelector } from "@redux/user/UserSelector"
interface Props {
  title: string
  data?: any
}

const Activityes = ({ title, data }: Props) => {
  const renderItem = ({ item, index }) => {
    return <ActivityesItems item={item} index={index} />
  }
  return (
    <View style={[styles.trendingNowReelContainer, { backgroundColor: "#000" }]}>
      <Label20Bold style={styles.activityTitle}>{title}</Label20Bold>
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

export default Activityes
