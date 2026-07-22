import React, { useState, useEffect } from "react"
import { View, TouchableOpacity } from "react-native"
import { WishListCategoriesStyles as styles } from "@styles/WishListCategoriesStyles"
import WishListCategoriesHeader from "../WishListScreen/WishListCategories/components/WishListCategoriesHeader"
import ContentList from "@components/ContentList"
import { SafeAreaa, CachedImage } from "@components"
import { AppStatuBar } from "@components/AppStatusBar"
import { useDispatch, useSelector } from "react-redux"
import { wishlistSelectors } from "@redux/wishlist/WishlistSelector"
import { getMapDetail } from "@redux/wishlist/WishlistActions"
import { postSelectors } from "@redux/posts/PostSelectors"

const SpotProfileCategoriesScreen = ({ route }) => {
  const [globalCategory, setGlobalCategory] = useState("global")
  const [customCategory, setCustomCategory] = useState("")
  const [selectedCategories, setSelectedCategories] = useState([])
  const [data, setData] = useState([])
  const [mapDisplayed, setMapDisplayed] = useState(true)
  const { spotProfile } = route.params
  const dispatch = useDispatch()
  const wishlistAlbums = useSelector(wishlistSelectors.wishlistAlbums)
  const mapCountryData = useSelector(postSelectors.mapPostContent)
  const attractionsData = useSelector(postSelectors.attractionsData)
  const [updateMapData, setUpdateMapData] = useState([])

  useEffect(() => {
    if (spotProfile) {
      dispatch(getMapDetail({ ...spotProfile }))
    }
  }, [])

  useEffect(() => {
    if (mapCountryData.length > 0) {
      setData(mapCountryData)
    }
  }, [mapCountryData])

  useEffect(() => {
    if (route?.params?.isCity) {
      if (
        mapCountryData.length !== undefined &&
        attractionsData?.activities?.length !== undefined
      ) {
        let newMapData: any = [...mapCountryData, ...attractionsData?.activities]
        console.log("newMapData", newMapData)
        setUpdateMapData(newMapData)
      }
    }
  }, [])

  const onSelectGlobalCategory = (category: string) => {
    setSelectedCategories([])
    setGlobalCategory(category)
    setData(mapCountryData)
    setCustomCategory("")
  }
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

  const onSelectCategory = (category: string) => {
    let updatedCategories = selectedCategories.includes(category)
      ? selectedCategories.filter((item) => item !== category)
      : [...selectedCategories, category]
    setGlobalCategory(updatedCategories.length == 0 ? "global" : "")
    setCustomCategory(updatedCategories)
    setSelectedCategories(updatedCategories)

    let filteredItems =
      updatedCategories.length == 0 ? mapCountryData : getFilteredItems(updatedCategories)

    setData(filteredItems)
  }
  const getFilteredItems = (updatedCategories) => {
    let filteredItems = []
    var mapNewData = mapCountryData ? mapCountryData : []
    if (route?.params?.isCity == true) {
      mapNewData.forEach((item: any) => {
        if (item?.empty == true)
          if (item?.posts_by_categories) {
            item?.posts_by_categories.forEach((postByCategory) => {
              if (updatedCategories.indexOf(postByCategory?.category?.category_name) !== -1) {
                filteredItems.push(item)
              }
            })
          }
      })
    } else {
      mapNewData.forEach((items: any) => {
        if (items?.posts_by_categories) {
          items?.posts_by_categories.forEach((postByCategory) => {
            if (updatedCategories.indexOf(postByCategory?.category?.category_name) !== -1) {
              filteredItems.push(items)
            }
          })
        }
      })
    }

    return [...new Set(filteredItems)]
  }

  return (
    <SafeAreaa edges={["top"]} style={styles.safeArea}>
      <AppStatuBar barStyle={"light-content"} />
      {!mapDisplayed && mapCountryData.length > 0 && (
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
          mapDisplayed={false}
          setMapDisplayed={(value) => {
            setMapDisplayed(value)
          }}
          customActivityData={
            route?.params?.isCity == true ? attractionsData?.activities || [] : []
          }
          onCustomCategory={onCustomCategory}
          customCategory={customCategory}
          spotProfile={spotProfile}
        />
        <View style={styles.list}>
          {mapCountryData?.length !== undefined && (
            <ContentList
              mapDisplayed={true}
              data={
                route?.params?.isCity == true
                  ? globalCategory == "global"
                    ? mapCountryData?.length == undefined
                      ? data
                      : attractionsData?.activities?.length == undefined
                      ? attractionsData?.estabilshments?.length == undefined
                        ? mapCountryData
                        : [...mapCountryData, ...attractionsData?.estabilshments]
                      : [
                          ...mapCountryData,
                          ...attractionsData?.activities,
                          ...attractionsData?.estabilshments,
                        ]
                    : customCategory == "custom_activity"
                    ? [...attractionsData?.activities]
                    : data
                  : globalCategory == "global"
                  ? mapCountryData?.length == undefined
                    ? data
                    : mapCountryData
                  : data
              }
              isCity={route?.params?.isCity}
              selectedCategories={selectedCategories}
              spotProfile={spotProfile}
            />
          )}
        </View>
      </View>
    </SafeAreaa>
  )
}

export default SpotProfileCategoriesScreen
