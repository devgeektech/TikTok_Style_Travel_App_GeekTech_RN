import React, { useState, useEffect, useRef } from "react"
import { View, ScrollView, LogBox } from "react-native"
import { SafeAreaa } from "@components"
import Theme from "@styles/Theme"
import { AppStatuBar } from "@components/AppStatusBar"
import Destinations from "./components/Destinations"
LogBox.ignoreLogs([
  "VirtualizedLists should never be nested", // TODO: Remove when fixed
])
import { useScrollToTop } from "@react-navigation/native"
import TripHeader from "./components/TripHeader"
import TripTravellers from "./components/TripTravellers"
import ExploreAndSave from "./components/ExploreAndSave"
import SavedToEnjoy from "./components/SavedToEnjoy"
import ContentList from "@components/ContentList"
import { tripsSelectors } from "@redux/trips/TripsSelector"
import { useSelector, useDispatch } from "react-redux"
import { useIsFocused } from "@react-navigation/native"
import { getMapDetail } from "@redux/wishlist/WishlistActions"
import { getTrip } from "@redux/trips/TripsActions"

export const TripScreen = ({ navigation: { navigate }, route }) => {
  const ref = React.useRef(null)
  const [travellers, setTravellers] = useState()
  const [destinations, setDestinations] = useState([])
  const [selectedDestination, setSelectedDestination] = useState()
  const isFocused = useIsFocused()
  const [globalCategory, setGlobalCategory] = useState("global")
  const [selectedCategories, setSelectedCategories] = useState([])
  const [data, setData] = useState([])
  const [selectedOption, setSelectedOption] = useState("content")
  const currentTrip = useSelector(tripsSelectors.currentTrip)
  const [title, setTitle] = useState("")
  const dispatch = useDispatch()
  const { params } = route
  const scrollViewRef = useRef()

  useScrollToTop(ref)

  useEffect(() => {
    console.log("currentTrip ", currentTrip)
    initializeData()
  }, [currentTrip])

  useEffect(() => {
    dispatch(getTrip({ trip_id: currentTrip?.trip_id, shouldNavigate: false }))
    console.log("isFocused ", isFocused)
  }, [isFocused])

  const initializeData = () => {
    if (currentTrip?.trip_id) {
      setTravellers([{ User: currentTrip?.User }, ...currentTrip?.trip_partners])
      setDestinations(currentTrip?.trip_destinations)
      setSelectedDestination(currentTrip?.trip_destinations[0])
      setData(currentTrip?.trip_destinations[0]?.content || [])
      setTitle(currentTrip?.name)
      if (currentTrip?.trip_destinations[0]?.is_country == true) {
        console.log("is country ", currentTrip?.trip_destinations[0])
        dispatch(getMapDetail(currentTrip?.trip_destinations[0]?.place))
      } else {
        // console.log("when is country false", currentTrip?.trip_destinations[0])
        dispatch(getMapDetail(currentTrip?.trip_destinations[0]?.place?.country))
      }
    }
  }
  const getSpotProfile = (selectedDestination) => {
    return selectedDestination?.place
  }

  const onSelectGlobalCategory = (category: string, content?: any) => {
    setSelectedCategories([])
    setGlobalCategory(category)
    if (content !== null && content !== undefined) {
      setData(content)
    } else {
      setData(selectedDestination?.content)
    }
  }

  const getFilteredItems = (updatedCategories) => {
    let filteredItems = []

    selectedDestination?.content.forEach((item) => {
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
  const onSelectCategory = (category: string) => {
    let updatedCategories = selectedCategories.includes(category)
      ? selectedCategories.filter((item) => item !== category)
      : [...selectedCategories, category]
    if (updatedCategories.length == 0) {
      onSelectGlobalCategory("global")
    } else {
      onSelectGlobalCategory("")
      setSelectedCategories(updatedCategories)
      let filteredItems = getFilteredItems(updatedCategories)
      console.log("filteredItems ", filteredItems)
      setData(filteredItems)
    }
  }

  return (
    <SafeAreaa edges={["top"]} style={{ flex: 1, backgroundColor: Theme.custom.black }}>
      <AppStatuBar barStyle={"light-content"} />
      <View style={{ flex: 1, backgroundColor: Theme.custom.white }}>
        <TripHeader title={title || ""} backTitle={"WISHLIST"} />
        <ScrollView
          showsVerticalScrollIndicator={false}
          nestedScrollEnabled={true}
          ref={scrollViewRef}
        >
          <TripTravellers travellers={travellers} />
          <Destinations
            destinations={destinations}
            selectedDestination={selectedDestination}
            onClickDestination={(d) => {
              setSelectedDestination(d)
              let content = d.content
              dispatch(getMapDetail(d?.place?.spotProfile))
              onSelectGlobalCategory("global", content)
            }}
          />
          <ExploreAndSave destination={selectedDestination} />
          <SavedToEnjoy
            globalCategory={globalCategory}
            setGlobalCategory={onSelectGlobalCategory}
            selectedCategories={selectedCategories}
            onSelectCategory={onSelectCategory}
            selectedOption={selectedOption}
            setSelectedOption={(option) => {
              if (option == "map") {
                setTimeout(() => {
                  // if (globalCategory == "global") {
                  onSelectGlobalCategory("global")
                  // } else {
                  //   setSelectedCategories(selectedCategories)
                  // }
                }, 1000)
                scrollViewRef?.current?.scrollToEnd({ animated: true })
              }
              setSelectedOption(option)
            }}
            selectedDestination={selectedDestination}
          />

          <ContentList
            mapDisplayed={selectedOption == "map"}
            data={data}
            selectedCategories={selectedCategories}
            spotProfile={getSpotProfile(selectedDestination)}
            containerStyle={{ height: 500 }}
          />
        </ScrollView>
      </View>
    </SafeAreaa>
  )
}
