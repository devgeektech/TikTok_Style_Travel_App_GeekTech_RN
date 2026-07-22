import { VideoContent } from "../../Profile/Components/VideoContent"

import { deleteSinglePost } from "@redux/posts/PostActions"
import { addOrRemoveWishlist } from "@redux/wishlist/WishlistActions"

import React, { useCallback, useEffect, useRef, useState } from "react"
import { Dimensions, View, FlatList } from "react-native"

import { useDispatch, useSelector } from "react-redux"
import { isIos } from "@helpers/UtilsHelper"
import { SafeAreaa } from "@components/SafeArea"
import { UserSelector } from "@redux/user/UserSelector"
import { customDebounce } from "@helpers/common"
import { postLikeDislike } from "@redux/albums/AlbumsActions"
import GestureRecognizer from "react-native-swipe-detect"
import NavigationService from "@navigation/NavigationService"
import { useAmplitude } from "@hooks/useAmplitude"

const { height, width } = Dimensions.get("window")

const CommunityPlayer = ({
  communityItem,
  communityItemIndex,
  currentCommunityItemIndex,
  setChildInitialIndex,
  initialIndex,
  resetData,
  fromTrending = false,
  fromCommunity = false,
  fromDiscover = false,
}) => {
  const [ampInstance] = useAmplitude()
  const dispatch = useDispatch()
  const [allPosts, setAllPosts] = useState([])
  const flatListRef = useRef<FlatList<any>>()
  const currentUser = useSelector(UserSelector.currentUser)
  const [currentPlayingIndex, setCurrentPlayingIndex] = useState(0)
  // const [initialIndex, setInitialIndex] = useState(0)
  const [profileData, setProfileData] = useState({})
  const config = {
    velocityThreshold: 0.1,
    directionalOffsetThreshold: 10,
  }
  const isLastItem = currentPlayingIndex == allPosts.length - 1

  useEffect(() => {
    if (fromCommunity == true) {
      setTimeout(() => {
        flatListRef?.current?.scrollToIndex({ animated: false, index: initialIndex })
      }, 100)
    }
  }, [communityItemIndex])

  useEffect(() => {
    setAllPosts(communityItem?.posts || [])
  }, [communityItemIndex])

  const viewConfigRef = React.useRef({ viewAreaCoveragePercentThreshold: 90, minimumVieTime: 1 })
  const onViewRef = React.useRef(({ viewableItems }) => {
    if (viewableItems.length > 0) {
      setCurrentPlayingIndex(viewableItems[0].index)
      setChildInitialIndex(viewableItems[0].index)
    }
  })

  const deletePost = (item) => {
    let filteredPosts = allPosts.filter((post) => post?.post_id !== item?.post_id)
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
      event_trigger_from: "Community Player",
      data: item,
    })

    setTimeout(() => {
      setAllPosts(filteredPosts)
    }, 2000)
  }

  const onLikeDislikePost = useCallback((item) => {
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
            fromDiscover: fromDiscover,
          }),
        ),
        100,
      )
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
        event_trigger_from: "Discover community player",
      })
    }
  }, [])

  const renderItem = ({ item, index }) => {
    if (fromCommunity == true && isLastItem == true) {
      return (
        <GestureRecognizer
          onSwipeUp={(state) => {
            if (isLastItem == true) {
              NavigationService.goBack()
            }
          }}
          config={config}
        >
          <VideoContent
            currentIndex={index}
            profileData={profileData}
            user_id={communityItem?.user_id}
            onHeartPress={() => onLikeDislikePost(item)}
            onWishlistPress={() => {
              onClickWishlist(item)
            }}
            onDeletePress={() => {
              deletePost(item)
            }}
            {...item}
            fromWishlist={false}
            fromCommunity={fromCommunity}
            fromTrending={fromTrending}
            fromDiscover={fromDiscover}
            key={index.toString()}
            currentPlayingIndex={currentPlayingIndex}
            communityItem={communityItem}
            pausedFromCommunity={currentCommunityItemIndex !== communityItemIndex}
            resetData={resetData}
          />
        </GestureRecognizer>
      )
    }
    return (
      <VideoContent
        currentIndex={index}
        profileData={profileData}
        user_id={communityItem?.user_id}
        onHeartPress={() => onLikeDislikePost(item)}
        onWishlistPress={() => {
          onClickWishlist(item)
        }}
        onDeletePress={() => {
          deletePost(item)
        }}
        {...item}
        fromWishlist={false}
        fromCommunity={fromCommunity}
        fromTrending={fromTrending}
        fromDiscover={fromDiscover}
        key={index.toString()}
        currentPlayingIndex={currentPlayingIndex}
        communityItem={communityItem}
        pausedFromCommunity={currentCommunityItemIndex !== communityItemIndex}
        resetData={resetData}
      />
    )
  }
  const _keyExtractor = (item, index) => index.toString()
  const getItemLayoutHorizontal = (data, index) => ({ length: width, offset: width * index, index })
  const getItemLayoutVertical = (data, index) => ({ length: height, offset: height * index, index })
  const CustomCarrousel = () => {
    return (
      <View style={{ width: width, height: height }}>
        <FlatList
          horizontal={fromCommunity == true ? false : true}
          ref={flatListRef}
          data={allPosts}
          bounces={false}
          windowSize={1}
          pagingEnabled={true}
          maxToRenderPerBatch={1}
          initialNumToRender={1}
          keyExtractor={_keyExtractor}
          removeClippedSubviews
          showsVerticalScrollIndicator={false}
          extraData={allPosts}
          onEndReachedThreshold={0.01}
          keyboardShouldPersistTaps="handled"
          renderItem={renderItem}
          viewabilityConfig={viewConfigRef.current}
          onViewableItemsChanged={onViewRef.current}
          getItemLayout={fromCommunity == true ? getItemLayoutVertical : getItemLayoutHorizontal}
          initialScrollIndex={initialIndex}
          contentContainerStyle={{ backgroundColor: "black" }}
          style={{ backgroundColor: "black" }}
        />
      </View>
    )
  }

  return isIos() ? CustomCarrousel() : <SafeAreaa>{CustomCarrousel()}</SafeAreaa>
}

export default CommunityPlayer
