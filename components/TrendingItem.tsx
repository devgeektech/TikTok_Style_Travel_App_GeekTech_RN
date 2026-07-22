import React, { FC } from "react"
import { DiscoverStyles as styles } from "@styles/DiscoverStyles"
import { Heading18 } from "@components/Text"
import { View, TouchableOpacity } from "react-native"
import { CachedBackgroundImage } from "@components"

interface TrendingItemProps {
  item: any
  onPress: () => void
}

export const TrendingItem: FC<TrendingItemProps> = ({ item, onPress }) => {
  const { category_name, discover_photo_url } = item

  return (
    <TouchableOpacity activeOpacity={0.7} style={styles.trendingItemContainer} onPress={onPress}>
      <CachedBackgroundImage style={styles.itemImage} source={{ uri: discover_photo_url }}>
        <View style={styles.trendingItemTitleContainer}>
          <Heading18 style={styles.trendingItemText}>{category_name}</Heading18>
        </View>
      </CachedBackgroundImage>
    </TouchableOpacity>
  )
}
