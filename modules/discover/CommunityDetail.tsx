import React, { useEffect, useState } from "react"
import { Dimensions, View, FlatList, StatusBar } from "react-native"
import { useSelector, useDispatch } from "react-redux"

import { communitySelectors } from "@redux/community/CommunitiesSelector"
import { postSelectors } from "@redux/posts/PostSelectors"
import CommunityPlayer from "./components/CommunityPlayer"
import { spotProfileSelector } from "@redux/spotProfile/SpotProfileSlector"
import { loadMoreVideos } from "@redux/posts/PostActions"

const { height, width } = Dimensions.get("window")
import GestureRecognizer from "react-native-swipe-detect"
import { useNavigationState } from "@react-navigation/native"
import NavigationService from "@navigation/NavigationService"
const CommunityDetail = ({ route }) => {
  const communityList = useSelector(communitySelectors.communityList)
  const trendingNowList = useSelector(postSelectors.trendingNowContent)
  const contentEndReached = useSelector(postSelectors.contentEndReached)
  const currentPage = useSelector(postSelectors.currentPage)
  const discoverList = useSelector(spotProfileSelector.countries)
  const dispatch = useDispatch()
  const {
    communityItem,
    fromTrending = false,
    fromCommunity = false,
    fromDiscover = false,
    initialParamIndex = -1,
    pagination = false,
    category_id,
  } = route?.params || {}
  const [currentPlayingIndex, setCurrentPlayingIndex] = useState(-1)

  const [data, setData] = useState([])
  const [tempData, setTempData] = useState([])
  const viewConfigRef = React.useRef({ viewAreaCoveragePercentThreshold: 90, minimumVieTime: 1 })
  const onViewRef = React.useRef(({ viewableItems, changed }) => {
    if (viewableItems.length > 0) {
      setCurrentPlayingIndex(viewableItems[0].index)
    }
  })
  const getItemLayoutHorizontal = (data, index) => ({ length: width, offset: width * index, index })
  const getItemLayoutVertical = (data, index) => ({ length: height, offset: height * index, index })
  const [ready, setReady] = useState(false)
  const config = {
    velocityThreshold: 0.1,
    directionalOffsetThreshold: 10,
  }
  const isLastItem = currentPlayingIndex == data.length - 1

  useEffect(() => {
    initialize()
    StatusBar.setHidden(true)
    return () => {
      StatusBar.setHidden(false)
    }
  }, [])
  useEffect(() => {
    if (fromTrending == true) {
      setData(trendingNowList)
      setTempData(trendingNowList)
    }
  }, [trendingNowList])
  useEffect(() => {
    if (
      currentPlayingIndex == data.length - 3 &&
      pagination == true &&
      contentEndReached !== true
    ) {
      if (category_id) {
        dispatch(loadMoreVideos({ category_id: category_id, page: currentPage + 1 }))
      }
    }
  }, [currentPlayingIndex])
  const initialize = () => {
    setReady(false)
    let filteredData = []
    if (fromTrending == true) {
      console.log("trendingNowList ", trendingNowList)
      filteredData = trendingNowList.filter((i) => i?.posts?.length > 0)
    } else if (fromCommunity == true) {
      filteredData = communityList.filter((i) => i?.posts?.length > 0)
    } else if (fromDiscover == true) {
      filteredData = discoverList.filter((i) => i?.posts?.length > 0)
    }

    const initialIndex = filteredData.indexOf(communityItem)
    console.log("initial index is ", initialIndex)
    setCurrentPlayingIndex(initialParamIndex == -1 ? initialIndex : initialParamIndex)
    setData(filteredData)
    setTempData(filteredData)
    setReady(true)
  }

  const handleChildIndex = (currentItemIndex, childInitialIndex) => {
    let updatedData = [...data]
    updatedData[currentItemIndex].initialIndex = childInitialIndex
    setData(updatedData)
  }
  const resetData = () => {
    let updatedData = [...tempData]
    const updatedList = updatedData.forEach((item, index) => (updatedData[index].initialIndex = 0))

    setData(updatedList || [])
  }

  return (
    <View style={{ width: width, height: height }}>
      {ready && (
        <FlatList
          horizontal={fromCommunity}
          showsHorizontalScrollIndicator={false}
          keyExtractor={(item, index) => `${index}`}
          data={data}
          renderItem={({ item, index }) => {
            if (fromCommunity == false && isLastItem == true) {
              return (
                <GestureRecognizer
                  onSwipeUp={(state) => {
                    if (isLastItem == true) {
                      NavigationService.goBack()
                    }
                  }}
                  config={config}
                >
                  <CommunityPlayer
                    communityItem={item}
                    communityItemIndex={currentPlayingIndex}
                    currentCommunityItemIndex={index}
                    setChildInitialIndex={(childInitialIndex) => {
                      // if (fromCommunity == true) {
                      handleChildIndex(index, childInitialIndex)
                      // }
                    }}
                    initialIndex={item?.initialIndex || 0}
                    resetData={resetData}
                    fromTrending={fromTrending}
                    fromCommunity={fromCommunity}
                    fromDiscover={fromDiscover}
                  />
                </GestureRecognizer>
              )
            }
            return (
              <CommunityPlayer
                communityItem={item}
                communityItemIndex={currentPlayingIndex}
                currentCommunityItemIndex={index}
                setChildInitialIndex={(childInitialIndex) => {
                  // if (fromCommunity == true) {
                  handleChildIndex(index, childInitialIndex)
                  // }
                }}
                initialIndex={item?.initialIndex || 0}
                resetData={resetData}
                fromTrending={fromTrending}
                fromCommunity={fromCommunity}
                fromDiscover={fromDiscover}
              />
            )
          }}
          contentContainerStyle={{ backgroundColor: "black" }}
          style={{ backgroundColor: "black" }}
          extraData={data}
          onEndReachedThreshold={0.01}
          keyboardShouldPersistTaps="handled"
          removeClippedSubviews
          bounces={false}
          windowSize={1}
          pagingEnabled={true}
          maxToRenderPerBatch={1}
          initialNumToRender={1}
          viewabilityConfig={viewConfigRef.current}
          onViewableItemsChanged={onViewRef.current}
          getItemLayout={fromCommunity == true ? getItemLayoutHorizontal : getItemLayoutVertical}
          initialScrollIndex={currentPlayingIndex}
        />
      )}
    </View>
  )
}

export default CommunityDetail
