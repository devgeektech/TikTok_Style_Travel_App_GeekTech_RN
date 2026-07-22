import React, { FC } from "react"
import { DiscoverStyles as styles } from "@styles/DiscoverStyles"
import { Heading27Bold } from "@components/Text"
import { View, FlatList } from "react-native"
import { useSelector } from "react-redux"
import { spotProfileSelector } from "@redux/spotProfile/SpotProfileSlector"
import DiscoverItem from "./DiscoverItem"
import { useLanguageHelper } from "@helpers/LanguageHelper"
interface DiscoverReelProps {}

const DiscoverReel: FC<DiscoverReelProps> = () => {
  const countries = useSelector(spotProfileSelector.countries)
  const { translation } = useLanguageHelper()

  return (
    <View style={styles.discoverReelContainer}>
      <Heading27Bold style={styles.containerHeading}> {translation("HOME.DISCOVER")}</Heading27Bold>
      <FlatList
        horizontal={true}
        showsHorizontalScrollIndicator={false}
        keyExtractor={(item, index) => `${index}`}
        data={countries}
        contentContainerStyle={styles.flatListContainer}
        renderItem={({ item }) => <DiscoverItem item={item} />}
      />
    </View>
  )
}

export default DiscoverReel
