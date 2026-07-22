import React from "react"
import { View } from "react-native"
import { WishListStyles as styles } from "@styles/WishListStyles"
import { Heading25 } from "@components"
import FilterItem from "./FilterItem"
import { useLanguageHelper } from "@helpers/LanguageHelper"

interface Props {
  selectedFilter: string
  onFilterSelect: (filter: string) => void
}

const WishListSearchBar = ({ selectedFilter, onFilterSelect }: Props) => {
  const { translation } = useLanguageHelper()

  return (
    <View style={styles.searchBarContainer}>
      <Heading25 style={styles.heading}>WISHLIST </Heading25>
      <View style={styles.filtersContainer}>
        <FilterItem
          title={"Search"}
          selected={selectedFilter}
          onFilterSelect={onFilterSelect}
          type={"Search"}
        />
        <FilterItem
          title={translation("MYTRIPS.COUNTRIES")}
          selected={selectedFilter}
          onFilterSelect={onFilterSelect}
          type={"Countries"}
        />
        <FilterItem
          title={translation("MYTRIPS.REGIONS")}
          selected={selectedFilter}
          onFilterSelect={onFilterSelect}
          type={"Regions"}
        />
        <FilterItem
          title={translation("MYTRIPS.CITIES")}
          selected={selectedFilter}
          onFilterSelect={onFilterSelect}
          type={"Cities"}
        />
      </View>
    </View>
  )
}

export default WishListSearchBar
