import React, { useEffect, useState } from "react"
import { View, ScrollView, TouchableOpacity } from "react-native"
import NavigationService from "@navigation/NavigationService"
import { CachedImage } from "@components"
import { useSelector, useDispatch } from "react-redux"
import { categoriesSelectors } from "@redux/categories/CategorySelectors"
import GlobalCategoryType from "@components/GlobalCategoryType"
import { WishListCategoriesStyles as styles } from "@styles/WishListCategoriesStyles"
import { Label18Bold, Label14Bold, Label22Bold, Label8 } from "@components"
import { TripsStyles as styles1 } from "@styles/TripsStyles"
import moment from "moment"
import { useLanguageHelper } from "@helpers/LanguageHelper"
import { translateCategoryName } from "@helpers/UtilsHelper"
interface Props {
  globalCategory: string
  setGlobalCategory: (category: string) => void
  selectedCategories: Array<string>
  onSelectCategory: (category: string) => void
  selectedOption: string
  setSelectedOption: (op: string) => void
  selectedDestination: any
}

const SavedToEnjoy = ({
  globalCategory,
  setGlobalCategory,
  selectedCategories,
  onSelectCategory,
  selectedOption,
  setSelectedOption,
  selectedDestination,
}: Props) => {
  const categoryList = useSelector(categoriesSelectors.categoryList)
  const [daysDifference, setDaysDifference] = useState("")
  const [from, setFrom] = useState("")
  const [to, setTo] = useState("")
  const { translation } = useLanguageHelper()

  useEffect(() => {
    if (selectedDestination) {
      let startDate = selectedDestination?.start_date
      let endDate = selectedDestination?.end_date
      let date1 = moment(startDate, "DD/MM/YYYY")
      let date2 = moment(endDate, "DD/MM/YYYY")
      const daysDifference = date2.diff(date1, "days")
      let dDifference = daysDifference.toString()

      setDaysDifference(dDifference == "NaN" ? "X" : dDifference)
      let updatedFrom = date1.format("DD MMM")
      let updatedTo = date2.format("DD MMM")
      setFrom(updatedFrom == "Invalid date" ? "X" : updatedFrom)
      setTo(updatedTo == "Invalid date" ? "Y" : updatedTo)
    }
  }, [selectedDestination])

  const WishListCategoryItem = ({ item }) => {
    const { category_name, discover_photo_url } = item
    return (
      <TouchableOpacity
        activeOpacity={0.8}
        onPress={() => onSelectCategory(category_name)}
        style={styles.categoryItemView}
      >
        <CachedImage
          source={{ uri: discover_photo_url }}
          style={[styles.categoryImage, category_name == "Nightlife" && styles.globalImage]}
        />
        <View style={styles.categoryNameContainer}>
          <Label8 style={[styles.categoryName, { color: "black" }]}>
            {translateCategoryName({ category_name: category_name })}
          </Label8>
        </View>
        {selectedCategories.includes(category_name) && <View style={styles.bar} />}
      </TouchableOpacity>
    )
  }
  return (
    <View style={styles1.savedToEnjoyContainer}>
      <View style={styles1.savedToEnjoyTitleContainer}>
        <Label22Bold style={styles1.savedAndEnjoyTitle}>
          {translation("NEWTRIP.SAVED_TO_ENJOY")}
        </Label22Bold>
        <View style={{ flexDirection: "row" }}>
          <TouchableOpacity
            style={{ marginRight: 15 }}
            onPress={() => setSelectedOption("content")}
          >
            <CachedImage
              source={
                selectedOption == "content"
                  ? require(`@assets/images/filtersSelected.png`)
                  : require(`@assets/images/filters.png`)
              }
              style={
                selectedOption == "content" ? { width: 52, height: 52 } : { width: 45, height: 45 }
              }
            />
          </TouchableOpacity>
          <TouchableOpacity onPress={() => setSelectedOption("map")}>
            <CachedImage
              source={
                selectedOption == "map"
                  ? require("@assets/images/mapFilterSelected.png")
                  : require("@assets/images/mapFilter.png")
              }
              style={
                selectedOption == "map" ? { width: 52, height: 52 } : { width: 45, height: 45 }
              }
            />
          </TouchableOpacity>
        </View>
      </View>
      <View style={styles1.travelDateView}>
        <Label18Bold style={styles1.blackTextColor}>
          {daysDifference} {translation("SPOTPROFILE.DAYS")}
        </Label18Bold>
        <Label14Bold> {` ${translation("SPOTPROFILE.FROM")}`}</Label14Bold>
        <Label14Bold style={styles1.blackTextColor}> {from}</Label14Bold>
        <Label14Bold> {` ${translation("SPOTPROFILE.TO")}`}</Label14Bold>
        <Label14Bold style={styles1.blackTextColor}> {to}</Label14Bold>
      </View>
      <ScrollView
        style={styles.categoriesView}
        horizontal={true}
        contentContainerStyle={styles.flatListContainer}
        showsHorizontalScrollIndicator={false}
      >
        <GlobalCategoryType
          selected={globalCategory}
          onSelect={setGlobalCategory}
          color={"black"}
        />
        {categoryList &&
          categoryList.map((item, index) => (
            <WishListCategoryItem item={item} key={index.toString()} />
          ))}
      </ScrollView>
    </View>
  )
}

export default SavedToEnjoy
