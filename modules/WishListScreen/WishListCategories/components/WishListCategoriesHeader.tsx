import React from "react"
import { View, FlatList, ScrollView, TouchableOpacity } from "react-native"
import { WishListCategoriesStyles as styles } from "@styles/WishListCategoriesStyles"
import { Heading22, AppIcon, CachedImage, Label8 } from "@components"
import GlobalCategoryType from "@components/GlobalCategoryType"
import NavigationService from "@navigation/NavigationService"
import Theme from "@styles/Theme"
import { useSelector, useDispatch } from "react-redux"
import { categoriesSelectors } from "@redux/categories/CategorySelectors"
import { resetWishlistAlbums } from "@redux/wishlist/WishlistActions"
import { getWishlistItemName, translateCategoryName } from "@helpers/UtilsHelper"

import {
  getSpotScreenNameForWishList,
  getLeftTitleForWishlist,
  getReferenceAirportForWishlist,
} from "@helpers/UtilsHelper"
import { UserSelector } from "@redux/user/UserSelector"
import GlobalCustomActivityType from "@components/GlobalCustomActivityType"

interface Props {
  globalCategory: string
  setGlobalCategory: (category: string) => void
  selectedCategories: Array<string>
  onSelectCategory: (category: string) => void
  mapDisplayed: boolean
  setMapDisplayed: (value: boolean) => void
  spotProfile: any
  onCustomCategory: (category: string) => void
  customCategory: string
  customActivityData: any
}

const WishListCategoriesHeader = ({
  globalCategory,
  selectedCategories,
  setGlobalCategory,
  onSelectCategory,
  mapDisplayed,
  setMapDisplayed,
  spotProfile,
  onCustomCategory,
  customCategory,
  customActivityData,
}: Props) => {
  const categoryList = useSelector(categoriesSelectors.categoryList)
  const language = useSelector(UserSelector.userLanguage)

  const dispatch = useDispatch()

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
          <Label8 style={styles.categoryName}>
            {translateCategoryName({ category_name: category_name })}
          </Label8>
        </View>
        {selectedCategories.includes(category_name) && <View style={styles.bar} />}
      </TouchableOpacity>
    )
  }

  const goToSpotProfile = () => {
    console.log("spotProfile ", spotProfile)
    const screenName = getSpotScreenNameForWishList(spotProfile)

    if (screenName == "SpotProfileScreen") {
      NavigationService.navigate("SpotProfileScreen", { country: spotProfile.country })
    } else if (screenName == "RegionsScreen") {
      console.log("RegionsScreen")
      NavigationService.navigate("RegionsScreen", {
        country: spotProfile.region.country || {},
        province: {},
        city: {},
        region: spotProfile.region,
        leftTitle: getLeftTitleForWishlist(spotProfile, language),
        reference_airport: getReferenceAirportForWishlist(spotProfile),
      })
    }
    if (screenName == "CitiesScreen") {
      NavigationService.navigate("CitiesScreen", {
        country: spotProfile?.city?.country || {},
        city: spotProfile?.city,
        region: spotProfile?.city?.region || {},
        province: {},
        leftTitle: getLeftTitleForWishlist(spotProfile, language),
        reference_airport: getReferenceAirportForWishlist(spotProfile),
      })
    } else {
      console.log("screenName is => ", screenName)
    }
  }
  return (
    <View style={styles.headerContainer}>
      <TouchableOpacity
        style={styles.backButton}
        onPress={() => {
          if (mapDisplayed) {
            setMapDisplayed(false)
          } else {
            dispatch(resetWishlistAlbums())
            NavigationService.goBack()
          }
        }}
      >
        <AppIcon
          icon={{
            name: "ii/ios-chevron-back-outline",
            color: Theme.brand.primary,
            size: 30,
          }}
        />
      </TouchableOpacity>
      <TouchableOpacity
        activeOpacity={0.5}
        style={styles.headerTextContainer}
        onPress={() => {
          goToSpotProfile()
        }}
      >
        <Heading22 style={styles.titleWhite}>
          {getWishlistItemName(spotProfile, language)}
        </Heading22>
        <CachedImage source={require("@assets/images/infoWhite.png")} style={styles.infoImage} />
      </TouchableOpacity>
      <ScrollView
        style={styles.categoriesView}
        horizontal={true}
        contentContainerStyle={styles.flatListContainer}
      >
        <GlobalCategoryType selected={globalCategory} onSelect={setGlobalCategory} />
        {customActivityData?.length !== 0 && (
          <GlobalCustomActivityType selected={customCategory} onSelect={onCustomCategory} />
        )}

        {categoryList &&
          categoryList.map((item, index) => (
            <WishListCategoryItem item={item} key={index.toString()} />
          ))}
      </ScrollView>
    </View>
  )
}

export default WishListCategoriesHeader
