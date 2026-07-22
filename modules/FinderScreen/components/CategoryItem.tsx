import React from "react"
import { View, TouchableOpacity } from "react-native"

import { FinderStyles as styles } from "@styles/FinderStyles"

import { AppImage, CachedImage } from "@components"
import { Label12 } from "@components/Text"

const fkImage = require("@assets/images/fk_category.png")
interface Props {
  item?: any
  onPress: (id: number) => void
  selected: boolean
  fk?: boolean
  title?: string
}

const CategoryItem = ({ item, onPress, selected, fk = false, title = "" }: Props) => {
  return (
    <TouchableOpacity style={styles.categoryBtn} onPress={() => onPress(fk ? {} : item)}>
      {selected && (
        <View
          style={[
            styles.selectedCategory,
            fk == false ? { ...styles.border } : { ...styles.fkOverlay },
          ]}
        >
          <CachedImage
            source={require("@assets/images/yellowTick.png")}
            style={{ zIndex: 1, width: 29, height: 21 }}
          />
        </View>
      )}
      <AppImage
        source={fk == true ? fkImage : { uri: item?.photo_url }}
        style={[styles.categoryImg, fk == false && styles.border]}
      />
      <Label12 style={[styles.categoryBtnText]}>{fk == true ? title : item?.category_name}</Label12>
    </TouchableOpacity>
  )
}

export default CategoryItem
