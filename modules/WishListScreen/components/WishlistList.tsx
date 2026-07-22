import React, { useEffect, useState } from "react"
import { View, TouchableOpacity } from "react-native"
import MasonryList from "@react-native-seoul/masonry-list"
import { WishListStyles as styles } from "@styles/WishListStyles"
import { CachedBackgroundImage, Label20Bold, AppIcon } from "@components"
import { generateRange } from "@helpers/UtilsHelper"
import NavigationService from "@navigation/NavigationService"
import { useDispatch, useSelector } from "react-redux"
import { wishlistSelectors } from "@redux/wishlist/WishlistSelector"
import { getWishlist } from "@redux/wishlist/WishlistActions"
import { getWishlistSpotImage, getWishlistItemName } from "@helpers/UtilsHelper"
import { useNavigation } from "@react-navigation/native"
import Theme from "@styles/Theme"
import { UserSelector } from "@redux/user/UserSelector"
import { getActivityAttractions } from "@redux/posts/PostActions"

const deleteIcon = {
  name: "fo/trash",
  color: Theme.ui.trashIcon,
  size: 25,
}
interface Props {
  selectedFilter: string
  editing: boolean
  onDeletePress: (item: any) => void
}

const WishlistList = ({ selectedFilter, editing = false, onDeletePress }: Props) => {
  const dispatch = useDispatch()
  const wishlist = useSelector(wishlistSelectors.wishlist)
  const language = useSelector(UserSelector.userLanguage)
  const wishlistSearchText = useSelector(wishlistSelectors.wishlistSearchText)
  const [data, setData] = useState([])
  const [range, setRange] = useState(generateRange(3, data.length))
  const navigation = useNavigation()

  useEffect(() => {
    let focus = navigation.addListener("focus", () => {
      dispatch(getWishlist())
    })

    return function cleanUp() {
      focus = null
    }
  }, [])

  useEffect(() => {
    handleFilterChange()
  }, [wishlist, wishlistSearchText, selectedFilter])

  const handleFilterChange = () => {
    let filteredData = []
    if (selectedFilter == "Search") {
      filteredData = wishlist
    } else if (selectedFilter == "Countries") {
      filteredData = wishlist.filter((item) => item.type == "country")
    } else if (selectedFilter == "Regions") {
      filteredData = wishlist.filter((item) => item.type == "region")
    } else if (selectedFilter == "Cities") {
      filteredData = wishlist.filter((item) => item.type == "city")
    }
    searchInWishlist(filteredData)
  }
  const searchInWishlist = (array) => {
    if (wishlistSearchText.length !== 0) {
      let filteredData = getFilteredData(array, selectedFilter)
      setData(filteredData)
      setRange(generateRange(3, filteredData.length))
    } else {
      setRange(generateRange(3, array.length))
      setData(array)
    }
  }

  const getFilteredData = (array, selectedFilter) => {
    if (selectedFilter == "Search") {
      return array.filter((item) =>
        language == "es"
          ? item?.country?.spanish_name.toLowerCase().includes(wishlistSearchText.toLowerCase()) ||
            item?.region?.spanish_name.toLowerCase().includes(wishlistSearchText.toLowerCase()) ||
            item?.city?.spanish_name.toLowerCase().includes(wishlistSearchText.toLowerCase())
          : item?.country?.english_name.toLowerCase().includes(wishlistSearchText.toLowerCase()) ||
            item?.region?.english_name.toLowerCase().includes(wishlistSearchText.toLowerCase()) ||
            item?.city?.english_name.toLowerCase().includes(wishlistSearchText.toLowerCase()),
      )
    } else if (selectedFilter == "Countries") {
      return array.filter((item) =>
        language == "es"
          ? item?.country?.spanish_name.toLowerCase().includes(wishlistSearchText.toLowerCase())
          : item?.country?.english_name.toLowerCase().includes(wishlistSearchText.toLowerCase()),
      )
    } else if (selectedFilter == "Regions") {
      return array.filter((item) =>
        language == "es"
          ? item?.region?.spanish_name.toLowerCase().includes(wishlistSearchText.toLowerCase())
          : item?.region?.english_name.toLowerCase().includes(wishlistSearchText.toLowerCase()),
      )
    } else if (selectedFilter == "Cities") {
      return array.filter((item) =>
        language == "es"
          ? item?.city?.spanish_name.toLowerCase().includes(wishlistSearchText.toLowerCase())
          : item?.city?.english_name.toLowerCase().includes(wishlistSearchText.toLowerCase()),
      )
    }
  }

  const renderItem = ({ item, i }) => {
    return (
      <TouchableOpacity
        key={`${i}0`}
        onPress={() => {
          if (!editing) {
            console.log("cityData", item)
            if (selectedFilter == "Cities") {
              dispatch(getActivityAttractions(item.city?.city_id))
              NavigationService.navigate("WishListCategoriesScreen", {
                spotProfile: item,
                isCity: selectedFilter == "Cities" ? true : false,
                city_id: selectedFilter == "Cities" ? item.city?.city_id : 0,
              })
            } else {
              NavigationService.navigate("WishListCategoriesScreen", {
                spotProfile: item,
                isCity: selectedFilter == "Cities" ? true : false,
                city_id: selectedFilter == "Cities" ? item.city?.city_id : 0,
              })
            }
          }
        }}
        activeOpacity={0.8}
      >
        <CachedBackgroundImage
          source={{
            uri: getWishlistSpotImage(item),
          }}
          style={[
            styles.listItemBackground,
            { height: range.includes(i) ? 312 : 152, width: "95%" },
          ]}
          imageStyle={styles.itemImageStyle}
        >
          <View style={styles.listTextContainer}>
            <Label20Bold style={styles.listItemTitle}>
              {getWishlistItemName(item, language)}
            </Label20Bold>
          </View>

          {editing ? (
            <TouchableOpacity
              activeOpacity={0.6}
              onPress={() => onDeletePress(item)}
              style={styles.deleteButton}
            >
              <AppIcon icon={deleteIcon} />
            </TouchableOpacity>
          ) : (
            <View />
          )}
        </CachedBackgroundImage>
      </TouchableOpacity>
    )
  }
  return (
    <MasonryList
      data={data}
      numColumns={2}
      showsVerticalScrollIndicator={false}
      renderItem={renderItem}
      onEndReachedThreshold={0.1}
      keyExtractor={(item, index): string => index.toString()}
    />
  )
}

export default WishlistList
