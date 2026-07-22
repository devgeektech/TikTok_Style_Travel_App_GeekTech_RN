import React, { useState, useEffect } from "react"
import { View, TouchableOpacity } from "react-native"
import { WishListCategoriesStyles as styles } from "@styles/WishListCategoriesStyles"
import WishListCategoriesHeader from "./components/WishListCategoriesHeader"
import ContentList from "@components/ContentList"
import { SafeAreaa, CachedImage } from "@components"
import { AppStatuBar } from "@components/AppStatusBar"
import { useDispatch, useSelector } from "react-redux"
import { wishlistSelectors } from "@redux/wishlist/WishlistSelector"
import { getWishlistAlbums, getMapDetail } from "@redux/wishlist/WishlistActions"
import { postSelectors } from "@redux/posts/PostSelectors"

const WishListCategoriesScreen = ({ route }) => {
  const [globalCategory, setGlobalCategory] = useState("global")
  const [customCategory, setCustomCategory] = useState("")
  const [selectedCategories, setSelectedCategories] = useState([])
  const [data, setData] = useState([])
  const [mapDisplayed, setMapDisplayed] = useState(false)
  const { spotProfile } = route.params
  const dispatch = useDispatch()
  const wishlistAlbums = useSelector(wishlistSelectors.wishlistAlbums)
  const attractionsData = useSelector(postSelectors.attractionsData)

  useEffect(() => {
    if (spotProfile) {
      dispatch(getWishlistAlbums({ ...spotProfile }))
      dispatch(getMapDetail({ ...spotProfile }))
    }
  }, [])

  useEffect(() => {
    if (wishlistAlbums.length > 0) {
      setData(wishlistAlbums)
    }
  }, [wishlistAlbums])

  const onCustomCategory = (category: string) => {
    if (customCategory == category) {
      setCustomCategory("")
      setGlobalCategory("global")
      setSelectedCategories([])
    } else {
      setCustomCategory(category)
      setGlobalCategory("")
      setSelectedCategories([])
    }
  }

  const onSelectGlobalCategory = (category: string) => {
    setSelectedCategories([])
    setGlobalCategory(category)
    setData(wishlistAlbums)
    setCustomCategory("")
  }

  const onSelectCategory = (category: string) => {
    console.log("category", category)
    let updatedCategories = selectedCategories.includes(category)
      ? selectedCategories.filter((item) => item !== category)
      : [...selectedCategories, category]
    setGlobalCategory(updatedCategories.length == 0 ? "global" : "")
    setSelectedCategories(updatedCategories)
    setCustomCategory("")

    let filteredItems =
      updatedCategories.length == 0 ? wishlistAlbums : getFilteredItems(updatedCategories)

    setData(filteredItems)
  }
  const getFilteredItems = (updatedCategories) => {
    let filteredItems = []
    var mapNewData = wishlistAlbums ? wishlistAlbums : []
    wishlistAlbums.forEach((item) => {
      if (item?.empty == true) {
      } else {
        item?.post?.posts_by_categories.forEach((postByCategory) => {
          if (updatedCategories.indexOf(postByCategory?.category?.category_name) !== -1) {
            filteredItems.push(item)
          }
        })
      }
    })

    return [...new Set(filteredItems)]
  }

  return (
    <SafeAreaa edges={["top"]} style={styles.safeArea}>
      <AppStatuBar barStyle={"light-content"} />
      {!mapDisplayed && wishlistAlbums.length > 0 && (
        <TouchableOpacity
          style={styles.mapButton}
          activeOpacity={0.8}
          onPress={() => {
            setMapDisplayed(true)

            //Small hack to fix the issue of not rendering
            // Markers on the map the first time
            setTimeout(() => {
              if (globalCategory == "global") {
                onSelectGlobalCategory("global")
              }
            }, 1000)
          }}
        >
          <CachedImage
            style={styles.mapButtonImage}
            source={require("@assets/images/mapButton.png")}
          />
        </TouchableOpacity>
      )}
      <View style={styles.container}>
        <WishListCategoriesHeader
          globalCategory={globalCategory}
          setGlobalCategory={onSelectGlobalCategory}
          selectedCategories={selectedCategories}
          onSelectCategory={onSelectCategory}
          mapDisplayed={mapDisplayed}
          setMapDisplayed={(value) => {
            setMapDisplayed(value)
          }}
          spotProfile={spotProfile}
          onCustomCategory={onCustomCategory}
          customCategory={customCategory}
          customActivityData={
            route?.params?.isCity == true ? attractionsData?.activities || [] : []
          }
        />
        <View style={styles.list}>
          <ContentList
            mapDisplayed={mapDisplayed}
            data={
              route?.params?.isCity == true
                ? globalCategory == "global"
                  ? wishlistAlbums.length == undefined
                    ? data
                    : attractionsData?.activities?.length == undefined
                    ? attractionsData?.estabilshments?.length == undefined
                      ? wishlistAlbums
                      : [...wishlistAlbums, ...attractionsData?.estabilshments]
                    : [
                        ...wishlistAlbums,
                        ...attractionsData?.activities,
                        ...attractionsData?.estabilshments,
                      ]
                  : customCategory == "custom_activity"
                  ? attractionsData?.activities
                  : data
                : globalCategory == "global"
                ? wishlistAlbums?.length == undefined
                  ? data
                  : wishlistAlbums
                : data
            }
            selectedCategories={selectedCategories}
            spotProfile={spotProfile}
            isCity={route?.params?.isCity}
          />
        </View>
      </View>
    </SafeAreaa>
  )
}

export default WishListCategoriesScreen
