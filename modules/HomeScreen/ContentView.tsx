import { VideoContent } from "../Profile/Components/VideoContent"

import {
  increaseCurrentVideoPosition,
  postLikeDislike,
  setCurrentAlbum,
  setCurrentVideoPosition,
} from "@redux/albums/AlbumsActions"
import { deleteSinglePost } from "@redux/posts/PostActions"
import { addOrRemoveWishlist } from "@redux/wishlist/WishlistActions"
import Theme from "@styles/Theme"
import React, { useCallback, useEffect, useRef, useState } from "react"
import { Dimensions, StyleSheet, Text, View, FlatList, StatusBar, AppState } from "react-native"
import Carousel from "react-native-snap-carousel"
import { useDispatch, useSelector } from "react-redux"
import { isIos, startVideoTimeTracker, stopVideoTimeTracker } from "@helpers/UtilsHelper"
import { SafeAreaa } from "@components/SafeArea"
import { UserSelector } from "@redux/user/UserSelector"
import { customDebounce } from "@helpers/common"
import Swiper from "react-native-swiper"
import { albumSelectors } from "@redux/albums/AlbumsSelectors"
const { height, width } = Dimensions.get("window")
import GestureRecognizer from "react-native-swipe-detect"
import { useAmplitude } from "@hooks/useAmplitude"

let timeout = 1000

export const ContentView = ({ navigation, route }) => {
  const dispatch = useDispatch()

  const [viewAbleItem, setViewAbleItem] = useState(0)
  const {
    albumId,
    profileData,
    posts = [],
    user_id,
    fromWishlist,
    fromCommunity,
    fromTrending,
    selectedIndex = 0,
    spotData,
  } = route?.params || {}
  const [allPosts, setAllPosts] = useState([])
  const [ampInstance] = useAmplitude()

  const flatListRef = useRef<FlatList<any>>()
  // const videoRef = useRef(null)
  const swiper = useRef(null)

  const searchedUserAlbums = useSelector(UserSelector.searchedUserAlbums)
  const currentUser = useSelector(UserSelector.currentUser)
  const currentUserAlbums = useSelector(UserSelector.currentUserAlbums)
  const isCurrentUser = user_id === currentUser?.user_id
  const [currentPlayingIndex, setCurrentPlayingIndex] = useState(-1)
  const isLastItem = currentPlayingIndex == allPosts.length - 1
  const config = {
    velocityThreshold: 0.1,
    directionalOffsetThreshold: 10,
  }

  useEffect(() => {
    if (
      (fromCommunity && fromCommunity == true) ||
      (fromWishlist && fromWishlist == true) ||
      (fromTrending && fromTrending == true)
    ) {
      setAllPosts(posts)
      setInitialSlide()
    } else {
      dispatch(setCurrentAlbum({ albumId }))
      setAllPosts(getUserPosts())
      setInitialSlide()
    }

    //video time tracker
    startVideoTimeTracker()

    AppState.addEventListener("change", onAppClose)

    return function cleanUp() {
      AppState.removeEventListener("change", onAppClose)
    }
  }, [])

  const onAppClose = (state) => {
    if (state === "background") {
      const time = stopVideoTimeTracker()

      ampInstance.logEvent("TIME_VIDEO", {
        Time: time,
        user_id: currentUser.user_id,
        username: currentUser.username,
        event_trigger_from: "Content view",
      })
    }
  }

  useEffect(() => {
    StatusBar.setHidden(true)

    return () => {
      StatusBar.setHidden(false)
    }
  })

  const setInitialSlide = () => {
    // if (selectedIndex && selectedIndex > 0) {
    //   console.log("selectedIndex ", selectedIndex)
    //   dispatch(setCurrentVideoPosition({ position: selectedIndex }))
    //   flatListRef?.current?.scrollToIndex({ animated: false, index: selectedIndex })
    //   // flatListRef.current?.scrollToOffset({ offset: 1, animated: false })
    // } else {
    // dispatch(setCurrentVideoPosition({ position: selectedIndex }))
    setCurrentPlayingIndex(selectedIndex)
    // }
  }

  const viewConfigRef = React.useRef({ viewAreaCoveragePercentThreshold: 90, minimumVieTime: 1 })
  const onViewRef = React.useRef(({ viewableItems }) => {
    if (viewableItems.length > 0) {
      // dispatch(setCurrentVideoPosition({ position: viewableItems[0].index }))
      setCurrentPlayingIndex(viewableItems[0].index)
    }
  })

  const getUserPosts = () => {
    let allPosts = []
    if (isCurrentUser) {
      const [filteredData] = currentUserAlbums.length
        ? currentUserAlbums.filter((item) => item.album_id === albumId)
        : []
      const { posts = [] } = filteredData || {}
      allPosts = posts
    } else {
      const [filteredData] = searchedUserAlbums.length
        ? searchedUserAlbums.filter((item) => item.album_id === albumId)
        : []
      const { posts = [] } = filteredData || {}
      allPosts = posts
    }

    return allPosts
  }

  const deletePost = (item) => {
    console.log("post for delete ", item)
    let filteredPosts = allPosts.filter((post) => post.post_id !== item.post_id)
    dispatch(
      deleteSinglePost({
        post_id: item.post_id,
        count: filteredPosts.length,
        album_id: item.album_id,
      }),
    )

    ampInstance.logEvent("VIDEO_DELETED", {
      user_id: currentUser.user_id,
      username: currentUser.username,
      event_trigger_from: "Content View",
      data: item,
    })

    setTimeout(() => {
      setAllPosts(filteredPosts)
    }, 2000)
  }

  const onLikeDislikePost = useCallback((item, all) => {
    const { post_id } = item || {}

    if (post_id !== undefined && item.user_id !== undefined && item.album_id !== undefined) {
      customDebounce(
        dispatch(
          postLikeDislike({
            post_id,
            user_id: item.user_id,
            albumId: item.album_id,
            fromTrending: fromTrending,
            fromCommunity: fromCommunity,
          }),
        ),
        100,
      )
      let tempPosts = [...all]
      const postIndex = tempPosts.findIndex((p) => p.post_id === post_id)
      if (postIndex > -1) {
        let liked = tempPosts[postIndex].likes.findIndex((l) => l.user_id === currentUser.user_id)
        if (liked > -1) {
          tempPosts[postIndex].likes.splice(liked, 1)
        } else {
          tempPosts[postIndex].likes.push({ user_id: currentUser.user_id, post_id })
        }
        setAllPosts(tempPosts)
      }
    }
  }, [])
  const onClickWishlist = useCallback((item) => {
    const { post_id } = item || {}

    if (post_id !== undefined) {
      customDebounce(dispatch(addOrRemoveWishlist(item)), 100)
      ampInstance.logEvent("WISHLIST_ADDED", {
        user_id: currentUser.user_id,
        username: currentUser.username,
        post_id,
        event_trigger_from: "Home screen content view",
      })
    }
  }, [])

  // const keyExtractor = useCallback((item, index) => `${index}`, [])

  // const getItemLayout = (data, index) => ({
  //   length: height,
  //   offset: height * index,
  //   index,
  // })

  // const renderItem = ({ item, index }) => {
  //   console.log("renderitem", item)
  //   return (
  //     <Swiper
  //       showsButtons={false}
  //       showsPagination={false}
  //       // horizontal={false}
  //       style={styles.wrapper}
  //       // onIndexChanged={(index) => {
  //       //   console.log("VIDEO IMPROVEMENT onIndexChanged ", index)
  //       //   // setLocalPosition(index)
  //       //   dispatch(setCurrentVideoPosition({ position: index }))
  //       // }}
  //     >
  //       {allPosts.map((item, index) => {
  //         return (
  //           <VideoContent
  //             onVideoEnd={(index) => {
  //               setTimeout(() => {
  //                 setViewAbleItem(viewAbleItem + 1)
  //                 listRef?.current?.snapToNext()
  //               }, 100)
  //             }}
  //             currentIndex={index}
  //             profileData={profileData}
  //             user_id={user_id}
  //             currentVisibleIndex={viewAbleItem}
  //             onHeartPress={() => onLikeDislikePost(item)}
  //             onDeletePress={() => {
  //               deletePost(item)
  //             }}
  //             {...item}
  //             navigation={navigation}
  //             postId={item.post_id}
  //             albumId={albumId}
  //           />
  //         )
  //       })}
  //     </Swiper>
  //   )
  // }

  const renderItem = ({ item, index }) => {
    if (isLastItem == true) {
      return (
        <GestureRecognizer
          onSwipeUp={(state) => {
            if (isLastItem == true) {
              navigation.goBack()
            }
          }}
          config={config}
        >
          <VideoContent
            // onVideoEnd={(videoIndex) => {
            //   console.log("VIDEO IMPROVEMENT onVideoEnd ", videoIndex)
            //   setTimeout(() => {
            //     dispatch(increaseCurrentVideoPosition())
            //     listRef?.current?.scrollBy(videoIndex)
            //   }, 100)
            // }}
            spotData={spotData}
            currentIndex={index}
            profileData={profileData}
            user_id={user_id}
            onHeartPress={() => onLikeDislikePost(item, allPosts)}
            onWishlistPress={() => {
              onClickWishlist(item)
            }}
            onDeletePress={() => {
              deletePost(item)
            }}
            {...item}
            navigation={navigation}
            fromWishlist={fromWishlist}
            fromCommunity={fromCommunity}
            fromTrending={fromTrending}
            key={index.toString()}
            currentPlayingIndex={currentPlayingIndex}
          />
        </GestureRecognizer>
      )
    }
    return (
      <VideoContent
        // onVideoEnd={(videoIndex) => {
        //   console.log("VIDEO IMPROVEMENT onVideoEnd ", videoIndex)
        //   setTimeout(() => {
        //     dispatch(increaseCurrentVideoPosition())
        //     listRef?.current?.scrollBy(videoIndex)
        //   }, 100)
        // }}
        spotData={spotData}
        currentIndex={index}
        profileData={profileData}
        user_id={user_id}
        onHeartPress={() => onLikeDislikePost(item, allPosts)}
        onWishlistPress={() => {
          onClickWishlist(item)
        }}
        onDeletePress={() => {
          deletePost(item)
        }}
        {...item}
        navigation={navigation}
        fromWishlist={fromWishlist}
        fromCommunity={fromCommunity}
        fromTrending={fromTrending}
        key={index.toString()}
        currentPlayingIndex={currentPlayingIndex}
      />
    )
  }
  const _keyExtractor = (item, index) => index.toString()
  const getItemLayout = (data, index) => ({
    length: height,
    offset: height * index,
    index,
  })
  const CustomCarrousel = () => {
    return (
      <View style={{ width: width, height: height }}>
        <FlatList
          ref={flatListRef}
          data={allPosts}
          bounces={false}
          windowSize={2}
          pagingEnabled={true}
          maxToRenderPerBatch={5}
          initialNumToRender={5}
          keyExtractor={_keyExtractor}
          removeClippedSubviews
          showsVerticalScrollIndicator={false}
          extraData={allPosts}
          onEndReachedThreshold={0.01}
          keyboardShouldPersistTaps="handled"
          renderItem={renderItem}
          viewabilityConfig={viewConfigRef.current}
          onViewableItemsChanged={onViewRef.current}
          getItemLayout={getItemLayout}
          initialScrollIndex={selectedIndex}
          contentContainerStyle={{ backgroundColor: "black" }}
          style={{ backgroundColor: "black" }}
        />
      </View>

      // <Swiper
      //   ref={swiper}
      //   showsButtons={false}
      //   showsPagination={false}
      //   horizontal={false}
      //   style={styles.wrapper}
      //   loop={false}
      //   onIndexChanged={(index) => {
      //     console.log("VIDEO IMPROVEMENT onIndexChanged ", index)
      //     dispatch(setCurrentVideoPosition({ position: index }))
      //   }}
      // >
      //   {allPosts.map((item, index) => {
      //     return renderItem({ item, index })
      //   })}
      // </Swiper>
      // <Carousel
      //   ref={listRef}
      //   windowSize={1}
      //   initialNumToRender={1}
      //   containerCustomStyle={{ backgroundColor: Theme.ui.cardShadow, flex: 1, padding: 0 }}
      //   showsVerticalScrollIndicator={false}
      //   data={allPosts}
      //   keyExtractor={keyExtractor}
      //   vertical
      //   shouldOptimizeUpdates
      //   itemHeight={height}
      //   sliderHeight={height}
      //   sliderWidth={width}
      //   enableMomentum
      //   getItemLayout={getItemLayout}
      //   itemWidth={width}
      //   // layout={isIos() ? "default" : "stack"}
      //   viewabilityConfig={viewConfigRef.current}
      //   onViewableItemsChanged={onViewRef.current}
      //   loop
      //   activeSlideAlignment={"center"}
      //   renderItem={renderItem}
      //   lockScrollWhileSnapping={!isIos()}
      //   onSnapToItem={(index) => {
      //     // setLocalPosition(index)
      //     console.log("VIDEO IMPROVEMENT onIndexChanged ", index)
      //     dispatch(setCurrentVideoPosition({ position: index }))
      //     // setPosition(index)
      //   }}
      // />
    )
  }

  //Add safearea only on android
  return isIos() ? CustomCarrousel() : <SafeAreaa>{CustomCarrousel()}</SafeAreaa>
}

const styles = StyleSheet.create({
  wrapper: {
    backgroundColor: "black",
  },
  slide1: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#9DD6EB",
  },
  slide2: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#97CAE5",
  },
  slide3: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#92BBD9",
  },
  text: {
    color: "#fff",
    fontSize: 30,
    fontWeight: "bold",
  },
})
