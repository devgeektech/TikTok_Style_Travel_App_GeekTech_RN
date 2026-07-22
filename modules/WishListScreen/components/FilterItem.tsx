import React from "react"
import { View, TouchableOpacity } from "react-native"
import { WishListStyles as styles } from "@styles/WishListStyles"
import { Label20Bold, AppIcon, CachedImage } from "@components"
import Theme from "@styles/Theme"
interface Props {
  title: string
  type: string
  selected: string
  onFilterSelect: (filter: string) => void
}

const FilterItem = ({ title, selected, onFilterSelect, type }: Props) => {
  if (title == "Search")
    return (
      <TouchableOpacity
        activeOpacity={0.8}
        style={styles.filterContainer}
        onPress={() => onFilterSelect(type)}
      >
        <View
          style={[
            styles.searchFilterIconContainer,
            type === selected && styles.searchFilterIconContainerBorder,
          ]}
        >
          <CachedImage
            source={require("@assets/images/globeSelected.png")}
            style={styles.mapImage}
            tintColor={type === selected ? Theme.custom.black : Theme.custom.filterText}
          />
          {/*<AppIcon*/}
          {/*  icon={{*/}
          {/*    name: "feather/search",*/}
          {/*    size: 23,*/}
          {/*    color: title === selected ? Theme.custom.black : Theme.custom.filterText,*/}
          {/*  }}*/}
          {/*/>*/}
        </View>
      </TouchableOpacity>
    )
  return (
    <TouchableOpacity
      activeOpacity={0.8}
      style={styles.filterContainer}
      onPress={() => onFilterSelect(type)}
    >
      <Label20Bold
        style={[
          styles.filterTitle,
          { color: type === selected ? Theme.custom.black : Theme.custom.filterText },
        ]}
      >
        {title}
      </Label20Bold>
      {type === selected && <View style={styles.filterBar} />}
    </TouchableOpacity>
  )
}

export default FilterItem
