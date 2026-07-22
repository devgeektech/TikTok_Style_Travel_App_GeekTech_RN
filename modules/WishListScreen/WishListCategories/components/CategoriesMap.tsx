import React, { useState, useRef, useEffect, useCallback, memo, useMemo } from "react"
import { View, StyleSheet, TouchableOpacity, Text } from "react-native"
import { PROVIDER_GOOGLE, Marker } from "react-native-maps"
import MapView from "react-native-map-clustering"
import Theme from "@styles/Theme"
import { customStyle } from "@styles/mapStyle"
import { getPriorityCategoryName } from "@helpers/UtilsHelper"
import CategoryContentList from "./CategoryContentList"
import { CachedImage, AppIcon } from "@components"
import { wishlistSelectors } from "@redux/wishlist/WishlistSelector"
import { useSelector, useDispatch } from "react-redux"
navigator.geolocation = require("@react-native-community/geolocation")
import Geolocation from "@react-native-community/geolocation"
import { setMapDetail } from "@redux/wishlist/WishlistActions"
import MarkerImage from "./MarkerImage"
import { getMapZoomLevel } from "@helpers/UtilsHelper"
import { getGooglePlaceType } from "@helpers/common"
import { UserSelector } from "@redux/user/UserSelector"
interface Props {
  data: any
  selectedCategories: Array<string>
  spotProfile: any
  isCity?: boolean
}

const CategoriesMap = ({ data, selectedCategories, spotProfile, isCity }: Props) => {
  const [selectedIndex, setSelectedIndex] = useState(-1)
  const [selectedPost, setSelectedPost] = useState(0)
  const [region, setRegion] = useState()
  const [pinClicked, setPinClicked] = useState(false)
  const mapView = useRef()
  const { zoomNumber = 8 } = useSelector(wishlistSelectors.mapDetail)
  const dispatch = useDispatch()
  const [zoom, setZoom] = useState(0)
  const language = useSelector(UserSelector.userLanguage)

  const INITIAL_REGION = {
    latitude: 52.5,
    longitude: 19.2,
    latitudeDelta: 8.5,
    longitudeDelta: 8.5,
  }

  useEffect(() => {
    getInitialRegion()
  }, [data, selectedCategories])

  const getInitialRegion = () => {
    if (data.length > 0) {
      if (data[0]?.post?.place || data[0]?.place || data[0]) {
        let place = data[0]?.post?.place || data[0]?.place || data[0]
        setTimeout(() => {
          animateCamera(place)
        }, 200)
      }
    }
  }
  useEffect(() => {
    if (spotProfile) {
      let zoomLevel = getMapZoomLevel(spotProfile)
      if (isNaN(zoomLevel.zoomNumber) == false) {
        setZoom(zoomLevel.zoomNumber)
      } else {
        setZoom(0)
      }
    }
  }, [spotProfile])
  const getTypeName = async (item: any) => {
    if (item?.type) {
      let checkhotel = await getGooglePlaceType({
        levelType: "hotel",
        level: item?.type,
      })
      let checkRestaurant = await getGooglePlaceType({
        levelType: "restaurant",
        level: item?.type,
      })
      let checknightLife = await getGooglePlaceType({
        levelType: "nightlife",
        level: item?.type,
      })
      return checkhotel == 1
        ? "hotel"
        : checkRestaurant == 1
        ? "restaurant"
        : checknightLife == 1
        ? "nightlife"
        : "other"
    } else {
      return "other"
    }
  }

  const animateCamera = (object) => {
    let zoomValue = zoom == 0 ? zoomNumber : zoom
    mapView?.current?.animateCamera({
      center: {
        latitude: object?.latitude || object?.lat,
        longitude: object?.longitude || object?.long,
      },
      heading: 0,
      pitch: 90,
      zoom: zoomValue + 3,
    })
  }

  const goToLocation = (index, id, lat, long, isChange) => {
    let itemIndex = temp.findIndex((t) => {
      return t?.post_id === id || t?.estabilshment_id === id || t?.civitatis_activity_id === id
    })
    setSelectedIndex(index)
    setSelectedPost(id)
    let newRegion = {}
    if (lat && long) {
      newRegion = {
        latitude: lat,
        longitude: long,
      }
    } else {
      let place = temp[itemIndex]?.post?.place || temp[itemIndex]?.place || temp[itemIndex]
      newRegion = {
        latitude: place?.latitude || place?.lat,
        longitude: place?.longitude || place?.long,
      }
    }
    if (!isChange) {
      animateCamera(newRegion)
    }
  }
  const getCurrentPosition = () => {
    try {
      Geolocation.getCurrentPosition(
        (position) => {
          const region = {
            latitude: position?.coords?.latitude,
            longitude: position?.coords?.longitude,
          }
          animateCamera(region)
        },
        (error) => {
          console.log("error ", error)
        },
      )
    } catch (e) {
      console.log("e ", e)
    }
  }

  const onRegionChangeComplete = () => {
    // This was causing rerender issues
    // mapView?.current
    //   ?.getCamera()
    //   .then(({ zoom }) => {
    //     console.log("zoom ", zoom)
    //     if (zoom > 3) {
    //       dispatch(setMapDetail({ zoomNumber: zoom - 3 }))
    //     }
    //   })
    //   .catch((e) => console.log(e))
  }

  const getPinImageName = (posts_by_categories, selectedCategories) => {
    return getPriorityCategoryName(posts_by_categories, selectedCategories)
  }

  var arr = []
  var temp = [...data]
  let arrayIndex = temp.findIndex((t) => t.post_id === selectedPost)
  temp.push(temp.splice(arrayIndex, 1)[0])

  const markers = useMemo(() => temp, [data])
  return (
    <View style={styles.mapContainer}>
      {zoomNumber && (
        <MapView
          ref={mapView}
          style={styles.map}
          provider={PROVIDER_GOOGLE}
          initialRegion={INITIAL_REGION}
          // showsUserLocation={true}
          showsMyLocationButton={false}
          zoomEnabled={true}
          minPoints={20}
          onRegionChangeComplete={onRegionChangeComplete}
        >
          {markers?.length > 0 &&
            markers.map((item, index) => {
              if (item?.empty == true) return
              if (item?.post?.place == null || item?.post?.place == undefined) {
                // if (item?.place == null || item?.place == undefined) return
                const latitude = item?.place?.latitude || item?.lat || item?.latitude
                const longitude = item?.place?.longitude || item?.long || item?.longitude
                if (latitude && longitude)
                  return (
                    <Marker
                      key={`${index}${item?.post?.place?.place_id}${Date.now()}`}
                      coordinate={{ latitude: latitude, longitude: longitude }}
                      onPress={() => {
                        setPinClicked(true)
                        let currentId =
                          item?.post_id || item?.civitatis_activity_id || item?.estabilshment_id
                        let isChange = true
                        goToLocation(index, currentId, latitude, longitude, isChange)
                      }}
                      tracksViewChanges={false}
                    >
                      <MarkerImage
                        key={`${index}${item?.post?.place?.place_id}${Date.now()}`}
                        selected={
                          selectedPost === item?.post_id ||
                          item?.civitatis_activity_id ||
                          item?.estabilshment_id
                        }
                        name={
                          item?.post_id
                            ? getPinImageName(item?.posts_by_categories, selectedCategories)
                            : item?.type
                            ? getTypeName(item?.type)
                            : item?.typologies
                            ? "custom_activity"
                            : "other"
                        }
                        selectedCategories={selectedCategories}
                        selectedImage={
                          selectedPost === item?.post_id ||
                          item?.civitatis_activity_id ||
                          item?.estabilshment_id
                        }
                      />
                    </Marker>
                  )
              } else {
                const latitude = item?.place?.latitude || item?.lat || item?.latitude
                const longitude = item?.place?.longitude || item?.long || item?.longitude
                if (latitude & longitude)
                  return (
                    <Marker
                      key={`${index}${item?.post?.place?.place_id}${Date.now()}`}
                      coordinate={{ latitude: latitude, longitude: longitude }}
                      onPress={() => {
                        setPinClicked(true)
                        let currentId =
                          item?.post_id || item?.civitatis_activity_id || item?.estabilshment_id
                        let isChange = true
                        goToLocation(index, currentId, latitude, longitude, isChange)
                      }}
                      tracksViewChanges={false}
                    >
                      <MarkerImage
                        key={`${index}${item?.post?.place?.place_id}${Date.now()}`}
                        selected={
                          selectedPost === item?.post_id ||
                          item?.civitatis_activity_id ||
                          item?.estabilshment_id
                        }
                        name={
                          item?.post_id
                            ? getPinImageName(item?.post?.posts_by_categories, selectedCategories)
                            : item?.type
                            ? getTypeName(item?.type)
                            : item?.typologies
                            ? "custom_activity"
                            : "other"
                        }
                        selectedCategories={selectedCategories}
                        selectedImage={
                          selectedPost === item?.post_id ||
                          item?.civitatis_activity_id ||
                          item?.estabilshment_id
                        }
                      />
                    </Marker>
                  )
              }
            })}
        </MapView>
      )}
      {selectedIndex !== -1 && pinClicked && (
        <CategoryContentList
          onClose={() => {
            setSelectedIndex(-1)
            setSelectedPost(0)
            setPinClicked(false)
          }}
          isCity={isCity}
          data={markers}
          onItemChange={goToLocation}
          selectedCategories={selectedCategories}
          selectedIndex={selectedIndex}
          selectedItem={selectedPost}
          language={language}
        />
      )}
      {!pinClicked && (
        <TouchableOpacity
          activeOpacity={0.7}
          style={styles.locationButton}
          onPress={() => getCurrentPosition()}
        >
          <AppIcon icon={{ name: "mt/location-searching", color: "grey", size: 25 }} />
        </TouchableOpacity>
      )}
    </View>
  )
}

const styles = StyleSheet.create({
  map: {
    ...StyleSheet.absoluteFillObject,
  },
  mapContainer: {
    flex: 1,
    backgroundColor: Theme.custom.white,
    height: "100%",
    width: "100%",
    justifyContent: "center",
    alignItems: "center",
  },
  marker: {
    width: 50,
    height: 65,
  },
  selectedMarker: {
    width: 50,
    height: 70,
  },
  locationButton: {
    justifyContent: "center",
    alignItems: "center",
    position: "absolute",
    zIndex: 1,
    bottom: 45,
    right: 20,
    borderRadius: 25,
    width: 50,
    height: 50,
    backgroundColor: "white",
  },
})

export default CategoriesMap
