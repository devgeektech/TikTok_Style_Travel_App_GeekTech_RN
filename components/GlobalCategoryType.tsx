import React from "react"
import { View, TouchableOpacity } from "react-native"
import { WishListCategoriesStyles as styles } from "@styles/WishListCategoriesStyles"
import { Label9, CachedImage } from "@components"

interface Props {
  selected: string
  onSelect: (category: string) => void
  color?: string
}

const GlobalCategoryType = ({ selected, onSelect, color = "white" }: Props) => {
  return (
    <TouchableOpacity
      activeOpacity={0.8}
      onPress={() => {
        onSelect("global")
      }}
      style={styles.categoryItemView}
    >
      <View style={[styles.categoryImage, styles.globalImage]}>
        <CachedImage source={require("@assets/images/lightPlay.png")} style={styles.play} />
      </View>
      <View style={styles.categoryNameContainer}>
        <Label9 style={[styles.categoryName, { color: color }]}>GLOBAL</Label9>
      </View>
      {selected == "global" && <View style={styles.bar} />}
    </TouchableOpacity>
  )
}

export default GlobalCategoryType
