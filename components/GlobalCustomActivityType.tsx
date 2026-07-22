import React from "react"
import { View, TouchableOpacity } from "react-native"
import { WishListCategoriesStyles as styles } from "@styles/WishListCategoriesStyles"
import { Label9, CachedImage } from "@components"

interface Props {
  selected: string
  onSelect: (category: string) => void
  color?: string
}

const GlobalCustomActivityType = ({ selected, onSelect, color = "white" }: Props) => {
  return (
    <TouchableOpacity
      activeOpacity={0.8}
      onPress={() => {
        onSelect("custom_activity")
      }}
      style={styles.categoryItemView}
    >
      <View
        style={[
          { width: 60, height: 60, borderRadius: 23, overflow: "hidden" },
          //   styles.globalImage,
        ]}
      >
        <CachedImage
          source={require("@assets/categories/headerCustomActivity_icon.png")}
          style={{ width: 60, height: 60 }}
          resizeMode="contain"
        />
      </View>
      <View style={styles.categoryNameContainer}>
        <Label9 style={[styles.categoryName, { color: color }]}>ACTIVITIES</Label9>
      </View>
      {selected == "custom_activity" && <View style={styles.bar} />}
    </TouchableOpacity>
  )
}

export default GlobalCustomActivityType
