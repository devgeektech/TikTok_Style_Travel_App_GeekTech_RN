import {
  AppStatuBar,
  AppIcon,
  Heading5,
  AppImage,
  Loader,
  Label14,
  CachedImage,
  Label11Bold,
} from "@components"
import { AppLoader } from "@components/AppLoader"
import { followUnFollowUser } from "@redux/user/UserActions"
import { ContentStyles } from "@styles/Content"
import Theme from "@styles/Theme"
import React, { useEffect, useState, useCallback, useRef } from "react"
import { View, TouchableOpacity, Dimensions } from "react-native"
import Video from "react-native-video"
import { useSelector, useDispatch } from "react-redux"
import dynamicLinks from "@react-native-firebase/dynamic-links"
import FollowUnfollowBtn from "./FollowUnfollowBtn"
import DeleteSheet from "./DeleteSheet"
import LikesUsersSheet from "./LikesUsersSheet"
import ReportSheet from "./Report/ReportSheet"
import SideBarButton from "@components/SideBarButton"
const disLikedImg = require("@assets/images/Like.png")
const likedImg = require("@assets/images/liked-heart.png")
const coheteImg = require("@assets/images/cohete.png")
const activeCoheteImg = require("@assets/images/cohete_active.png")
const hotalCoheteImg = require("@assets/images/cohete_hotal.png")
const partyCoheteImg = require("@assets/images/cohete_party.png")
const restaurantCoheteImg = require("@assets/images/cohete_restaurant.png")
const shareWhite = require("@assets/images/shareWhite.png")
const whiteHand = require("@assets/images/hand.png")
const greenHand = require("@assets/images/greenFilledHand.png")
const whiteStar = require("@assets/images/whiteBorderStar.png")
const yellowStar = require("@assets/images/yellowFilledStar.png")
import Share from "react-native-share"
import { UserSelector } from "@redux/user/UserSelector"
import { albumSelectors } from "@redux/albums/AlbumsSelectors"
import { postSelectors } from "@redux/posts/PostSelectors"
import { wishlistSelectors } from "@redux/wishlist/WishlistSelector"
import { openMap } from "@helpers/common"
import { getPlaceSpotProfile } from "@redux/spotProfile/SpotProfileActions"
import { spotProfileSelector } from "@redux/spotProfile/SpotProfileSlector"
import { searchUser } from "@redux/user/UserActions"
import { useIsFocused } from "@react-navigation/native"
import VideoDescription from "./VideoDescription"
import LinearGradient from "react-native-linear-gradient"
import { useLanguageHelper } from "@helpers/LanguageHelper"
import NavigationService from "@navigation/NavigationService"
import GoModal from "./GoModal"
import ActionSheet from "react-native-actionsheet"
import { useAmplitude } from "@hooks/useAmplitude"
import { stopVideoTimeTracker } from "@helpers/UtilsHelper"
import TripModal from "./TripModal"
export const VideoContent = ({
  currentIndex = 0,
  onHeartPress,
  onDeletePress,
  onWishlistPress,
  profileData = {},
  user_id,
  spotData,
  ...rest
}) => {
  const {
    fileStorage_url = null,
    place = {},
    description = "",
    album_id,
    post_id,
    fromTrending = false,
    fromWishlist,
    fromCommunity = false,
    fromDiscover = false,
    User,
    currentPlayingIndex,
    communityItem = {},
    pausedFromCommunity = false,
    likes = [],
    resetData,
    song = null,
  } = rest || {}
  const [buffering, setBuffering] = useState(false)
  const [followdByMe, setFollowedByMe] = useState(false)
  const [goModalVisibility, setGoModalVisibility] = useState(false)
  const [placeDataVisibility, setPlaceDataVisibility] = useState(false)

  const [likesCount, setLikesCount] = useState(0)
  const currentUser = useSelector(UserSelector.currentUser)
  const { updatePost = {} } = useSelector((state) => state?.post)
  const { progress: deleteLoading } = updatePost
  const isCurrentUser = user_id === currentUser?.user_id
  const spotProfileLoading = useSelector(spotProfileSelector.spotProfileLoading)
  // const [uri, setUri] = useState("")
  const videoRef = useRef(null)
  const dispatch = useDispatch()
  const refRBSheet = useRef()
  const likesSheet = useRef()
  const reportSheet = useRef()
  const questionBlockReport = useRef()
  const [liked, setLiked] = useState(false)
  const [addedInWishlist, setAddInWishlist] = useState(false)
  const loading = useSelector(UserSelector.loading)
  const searchedUser = useSelector(UserSelector.searchedUser)
  const followings = useSelector(UserSelector.currentUserFollowings)
  const searchedUserAlbums = useSelector(albumSelectors.searchedUserAlbums)
  const myAlbums = useSelector(albumSelectors.myAlbums)
  const postsLoading = useSelector(postSelectors.postsLoading)
  const currentPositionVideo = useSelector(albumSelectors.videoPosition)
  const trendingNowContent = useSelector(postSelectors.trendingNowContent)
  const wishlistLoading = useSelector(wishlistSelectors.wishlistLoading)
  const wishlists = useSelector(wishlistSelectors.wishlists)
  const likesList = useSelector(UserSelector.likesList)
  const gradientColors = ["rgba(0,0,0,0.00)", "rgba(0,0,0,0.50)"]
  const language = useSelector(UserSelector.userLanguage)

  const [paused, setPaused] = useState(true)
  const [searched, setSearched] = useState(false)
  const searchLoading = useSelector(UserSelector.searchLoading)
  const [reSizeMode, setReSizeMode] = useState("cover")
  const isFocused = useIsFocused()
  const [ampInstance] = useAmplitude()
  const [viewLayout, setLayout] = useState({ width: 0, height: 0 })
  // console.log("restData>>>", rest)

  const { translation } = useLanguageHelper()

  useEffect(() => {
    checkPostLiked()
  }, [])

  useEffect(() => {
    if (spotProfileLoading == false && currentIndex == currentPlayingIndex) {
      setPaused(false)
    }
  }, [spotProfileLoading])

  useEffect(() => {
    if (!isFocused) setPaused(true)
    if (isFocused && currentIndex == currentPlayingIndex && paused == true) {
      setPaused(false)
    }
  }, [isFocused])
  const checkPostLiked = () => {
    console.log("checkPostLiked")
    if (fromCommunity == true || fromTrending == true || fromDiscover == true) {
      setLikesCount(likes?.length || 0)
      setLiked(likes?.filter((el) => el.user_id == currentUser?.user_id).length > 0)
      setAddInWishlist(wishlists.filter((el) => el?.post_id == post_id).length > 0)
    }
    // else if (fromTrending && fromTrending == true) {
    //   let post = trendingNowContent.filter((post) => post?.post_id === post_id)[0]

    //   setLikesCount(post?.likes.length || 0)
    //   setLiked(post?.likes?.filter((el) => el.user_id == currentUser?.user_id).length > 0)
    //   setAddInWishlist(wishlists.filter((el) => el?.post_id == post?.post_id).length > 0)
    // }
    else {
      let album: any = {}
      let post: any = {}

      let inMyAlbums = myAlbums.filter((album) => album.album_id == album_id).length > 0
      if (inMyAlbums && isCurrentUser) {
        album = myAlbums.filter((album) => album.album_id == album_id)[0]
      } else {
        if (searchedUserAlbums.length > 0) {
          album = searchedUserAlbums.filter((album) => album.album_id == album_id)[0]
        }
      }

      post = album?.posts?.filter((post) => post?.post_id === post_id)[0]

      setLikesCount(post?.likes?.length || 0)
      setLiked(post?.likes?.filter((el) => el.user_id == currentUser?.user_id).length > 0)
      setAddInWishlist(wishlists.filter((el) => el.post_id == post?.post_id).length > 0)
    }
  }

  useEffect(() => {
    if (followings.length > 0)
      setFollowedByMe(followings.filter((following) => following.user_id === user_id).length > 0)
  }, [followings])

  const onFollowUnfollow = () => {
    if (user_id) {
      dispatch(followUnFollowUser({ following: user_id, searched_user_id: searchedUser.user_id }))
    }
  }

  useEffect(() => {
    // console.log("URL RECIBIDA ", fileStorage_url)
    // console.log(`VIDEO POSTIONS ${currentIndex}-${currentPlayingIndex}`)
    if (currentIndex == currentPlayingIndex) {
      setPaused(false)
    } else {
      setPaused(true)
    }
    try {
      if (videoRef.current) {
        // console.log("VIDEO REF VIDEO", videoRef.current)
        videoRef?.current?.seek(0)
      }
    } catch (error) {
      console.log("VIDEO ERROR ", error)
    }
  }, [currentPlayingIndex])

  // useEffect(() => {
  //   console.log("VIDEO IMPROVEMENT currentIndex", currentIndex)
  //   console.log("VIDEO IMPROVEMENT currentPositionVideo", currentPlayingIndex)
  // }, [currentIndex, currentPlayingIndex])

  // useEffect(() => {
  //   if (paused) {
  //     console.log("PAUSING VIDEO currentIndex", currentIndex)
  //   } else {
  //     console.log("RESUMING VIDEO currentIndex", currentIndex)
  //   }
  // }, [paused])

  const onShare = async () => {
    const link = await dynamicLinks().buildShortLink({
      link: `https://beder.app/video?post_id=${post_id}`,
      domainUriPrefix: "https://bederapp.page.link",
      ios: {
        bundleId: "app.beder",
        appStoreId: "1609301338",
      },
      android: {
        packageName: "com.bederapp",
      },
      navigation: {
        forcedRedirectEnabled: true,
      },
      analytics: {
        campaign: "video",
      },
    })
    const shareOptions = {
      title: "Share to",
      message: `${link}`,
    }
    Share.open(shareOptions)
      .then((response) => console.log("share response ", response))
      .catch((e) => console.log("share error ", e))
  }

  const handelLikeDislike = () => {
    if (liked) {
      setLikesCount((prevCount) => prevCount - 1)
    } else {
      setLikesCount((prevCount) => prevCount + 1)
    }
    setLiked(!liked)
    onHeartPress()
  }
  const handelWishlistClick = () => {
    console.log("Pre change addedInWishlist", addedInWishlist)
    setAddInWishlist(!addedInWishlist)
    onWishlistPress()
  }

  const handelOnPressLikeDisLike = () => {
    if (isCurrentUser) {
      setPaused(true)
      likesSheet?.current.open()
    } else {
      handelLikeDislike()
    }
  }

  const handelOnPressGO = () => {
    setGoModalVisibility(!goModalVisibility)
    setPlaceDataVisibility(false)
  }

  const handlePlaceDataVisibility = () => {
    if (
      place?.hotel == 1 ||
      place?.restaurant == 1 ||
      place?.nightlife == 1 ||
      place?.custom_activity == 1
    ) {
      setPlaceDataVisibility(!placeDataVisibility)
    } else {
      NavigationService.navigate("FullActivityScreen", { place: place })
    }
  }

  const renderTripModal = () => {
    if (
      place?.hotel == 1 ||
      place?.restaurant == 1 ||
      place?.nightlife == 1 ||
      place?.custom_activity == 1
    ) {
      return (
        <TripModal layout={viewLayout} isVisible={placeDataVisibility} rest={rest} place={place} />
      )
    }
  }

  const handleMapOpen = () => {
    if (fromCommunity) {
      openMap(place?.latitude, place?.longitude, communityItem?.username)
    } else {
      openMap(place?.latitude, place?.longitude, currentUser?.username)
    }
  }

  const getThumbnail = () => {
    if (fromWishlist || fromTrending || fromDiscover || fromCommunity) {
      return User?.thumbnail
    } else {
      return searchedUser?.thumbnail
    }
  }
  const getUsername = () => {
    if (fromTrending || fromWishlist || fromCommunity || fromDiscover) {
      return User?.username
    } else {
      return searchedUser?.username
    }
  }

  const getPausedValue = (searched, currentIndex, currentPlayingIndex) => {
    if (searched == true) {
      return true
    } else {
      if (fromCommunity || fromTrending || fromDiscover) {
        if (currentIndex == currentPlayingIndex && pausedFromCommunity == false) {
          return isFocused == true ? paused : true
        }
        return true
      } else {
        return currentIndex == currentPlayingIndex && isFocused == true ? paused : true
      }
    }
  }

  if (fileStorage_url == "undefined") return null
  return (
    <View style={ContentStyles.screen}>
      <LinearGradient
        start={{ x: 0, y: 1 }}
        end={{ x: 0, y: 0 }}
        colors={gradientColors}
        style={ContentStyles.topGradient}
      />

      {loading ||
      postsLoading ||
      wishlistLoading ||
      deleteLoading ||
      searchLoading ||
      spotProfileLoading ? (
        <Loader style={[ContentStyles.loaderOverlay, ContentStyles.loader]} />
      ) : (
        <></>
      )}

      <View style={ContentStyles.mainContent}>
        <View style={[ContentStyles.topContent, { width: "25%" }]}>
          <View style={ContentStyles.topIcons}>
            <TouchableOpacity
              activeOpacity={0.5}
              onPress={() => {
                // setSearched(true)
                setPaused(true)
                dispatch(getPlaceSpotProfile({ place: place, isTrending: false }))
                ampInstance.logEvent("I_SPOT_CHECKED", {
                  user_id: currentUser.user_id,
                  username: currentUser.username,
                  event_trigger_from: "Video content",
                })
              }}
            >
              <AppIcon
                icon={{
                  name: "ii/ios-information-circle-outline",
                  color: "white",
                  size: 40,
                }}
              />
            </TouchableOpacity>
            <Heading5 style={[ContentStyles.spotText, { textAlign: "center" }]}>
              {language == "en"
                ? spotData?.english_name ||
                  spotData?.region?.english_name ||
                  spotData?.city?.english_name ||
                  spotData?.country?.english_name ||
                  spotData?.current_location ||
                  spotData?.data?.profileData?.current_location ||
                  spotData?.User?.current_location ||
                  spotData?.place?.english_name ||
                  User?.current_location ||
                  "Spot"
                : spotData?.spanish_name ||
                  spotData?.region?.spanish_name ||
                  spotData?.city?.spanish_name ||
                  spotData?.country?.spanish_name ||
                  spotData?.current_location ||
                  spotData?.data?.profileData?.current_location ||
                  spotData?.User?.current_location ||
                  spotData?.place?.spanish_name ||
                  User?.current_location ||
                  "Spot"}
            </Heading5>
          </View>
        </View>
        <TouchableOpacity
          activeOpacity={0.8}
          onPress={handleMapOpen}
          style={[ContentStyles.locationButton, { width: "50%", marginRight: "13%" }]}
        >
          <Heading5 style={ContentStyles.topBarTxt}>
            {place?.name || ""}
            <AppIcon
              icon={{
                name: "ii/md-location-sharp",
                color: "white",
                size: 20,
              }}
            />
          </Heading5>
        </TouchableOpacity>
        <AppIcon
          onPress={() => {
            if (resetData !== null && resetData !== undefined) {
              resetData()
            }
            NavigationService.goBack()
            const time = stopVideoTimeTracker()

            ampInstance.logEvent("TIME_VIDEO", {
              Time: time,
              post_id,
              user_id: currentUser.user_id,
              username: currentUser.username,
              event_trigger_from: "Video content",
            })
          }}
          icon={{
            name: "ev/close",
            color: "white",
            size: 30,
          }}
        />
      </View>

      {/* {currentIndex == currentPositionVideo ? ( */}
      <Video
        ignoreSilentSwitch="ignore"
        resizeMode={reSizeMode}
        ref={videoRef}
        source={{ uri: fileStorage_url }}
        preferredForwardBufferDuration={10}
        onBuffer={({ isBuffering = false }) => {
          setBuffering(isBuffering ? true : false)
        }}
        bufferConfig={{
          minBufferMs: 0,
          maxBufferMs: 60000,
          bufferForPlaybackMs: 1000,
          bufferForPlaybackAfterRebufferMs: 2000,
        }}
        automaticallyWaitsToMinimizeStalling={false}
        hideShutterView
        controls={false}
        onError={(err) => {
          setBuffering(false)
          // alert("Something went wrong")
        }}
        onLoadStart={() => {
          setBuffering(true)
        }}
        onLoad={(response) => {
          setBuffering(false)
          const { width, height, orientation } = response.naturalSize
          if (orientation == "landscape" && height < width) {
            setReSizeMode("contain")
          }
        }}
        // onEnd={() =>
        //   onVideoEnd(currentPositionVideo)
        // }
        repeat={true}
        style={ContentStyles.backgroundVideo}
        playInBackground={false}
        paused={getPausedValue(searched, currentIndex, currentPlayingIndex)}
        // poster={thumbnail_url}
        // posterResizeMode={reSizeMode}
      />
      {/* ) : null} */}
      <View style={ContentStyles.videoContent}>
        <View style={ContentStyles.bottomBarContent}>
          <View style={ContentStyles.followWrapper}>
            <View style={isCurrentUser || followdByMe ? ContentStyles.followBorder : {}}>
              <TouchableOpacity
                activeOpacity={0.7}
                onPress={() => {
                  // if (followdByMe) {
                  // setSearched(true)
                  setPaused(true)
                  dispatch(searchUser(isCurrentUser ? currentUser?.username : getUsername()))
                  // }
                }}
              >
                <AppImage
                  source={{
                    uri: isCurrentUser ? currentUser?.thumbnail : getThumbnail(),
                  }}
                  style={ContentStyles.avatar}
                />
              </TouchableOpacity>
            </View>
            <FollowUnfollowBtn
              isCurrentUser={isCurrentUser}
              followedByMe={followdByMe}
              onPress={onFollowUnfollow}
              hideUnFollow={true}
            />
          </View>

          <View>
            <TouchableOpacity
              activeOpacity={0.7}
              onPress={() => {
                setPaused(true)
                dispatch(searchUser(isCurrentUser ? currentUser?.username : getUsername()))
              }}
            >
              <Heading5 style={ContentStyles.bottomBarTxt}>
                {isCurrentUser ? currentUser?.username : getUsername()}
              </Heading5>
            </TouchableOpacity>

            <VideoDescription text={description} targetLines={3} />
            <View
              style={{
                paddingLeft: 10,
                flexDirection: "row",
                alignItems: "center",
                minWidth: 200,
                maxWidth: 200,
                width: 200,
                marginTop: 5,
              }}
            >
              <CachedImage
                source={require("@assets/images/song.png")}
                style={{ width: 13, height: 15 }}
              />

              <Label11Bold style={{ color: "white", marginLeft: 4 }} numberOfLines={2}>
                {song
                  ? `${song?.title} - ${song?.artist}`
                  : translation("FULLSCREEN.ORIGINAL_SONG")}
              </Label11Bold>
            </View>
          </View>
        </View>

        <View
          style={ContentStyles.sideBarContent}
          onLayout={(event) => {
            const layout = event.nativeEvent.layout
            setLayout(layout)
          }}
        >
          <View style={ContentStyles.sideBarView}>
            <View>
              <GoModal
                isVisible={goModalVisibility}
                rest={rest}
                index={currentIndex}
                place={place}
                layout={viewLayout}
                activityPress={() => {
                  handlePlaceDataVisibility()
                }}
              />

              {renderTripModal()}
              <SideBarButton
                source={
                  place?.hotel == 1
                    ? hotalCoheteImg
                    : place?.restaurant == 1
                    ? restaurantCoheteImg
                    : place?.nightlife == 1
                    ? partyCoheteImg
                    : place?.custom_activity == 1
                    ? activeCoheteImg
                    : coheteImg
                }
                onPress={handelOnPressGO}
                heading={" "}
                redCircle={false}
                title={"GO"}
                containerStyle={ContentStyles.shareButtonContainer}
              />
            </View>

            {liked && (
              <SideBarButton
                source={likedImg}
                onPress={handelOnPressLikeDisLike}
                heading={`${likesCount}`}
                redCircle={isCurrentUser && likesCount > 0}
                title={translation("FULLSCREEN.LIKE")}
                containerStyle={ContentStyles.shareButtonContainer}
              />
            )}
            {!liked && (
              <SideBarButton
                source={disLikedImg}
                onPress={handelOnPressLikeDisLike}
                heading={`${likesCount}`}
                redCircle={isCurrentUser && likesCount > 0}
                title={translation("FULLSCREEN.LIKE")}
                containerStyle={ContentStyles.shareButtonContainer}
              />
            )}

            <SideBarButton
              source={addedInWishlist ? greenHand : whiteHand}
              onPress={() => {
                handelWishlistClick()
              }}
              title={translation("FULLSCREEN.ADD_TO_WISHLIST")}
              containerStyle={ContentStyles.shareButtonContainer}
            />

            <SideBarButton
              source={shareWhite}
              onPress={() => onShare()}
              title={translation("FULLSCREEN.SHARE")}
              containerStyle={ContentStyles.shareButtonContainer}
            />
            <View style={ContentStyles.sideBarButton}>
              <AppIcon
                onPress={() => {
                  if (isCurrentUser) {
                    refRBSheet?.current.open()
                  } else {
                    questionBlockReport?.current.show()
                  }
                }}
                icon={{
                  name: "et/dots-three-horizontal",
                  color: "white",
                  size: 30,
                }}
              />
            </View>
          </View>
        </View>
      </View>
      {isCurrentUser && (
        <DeleteSheet
          ref={refRBSheet}
          onDeletePress={() => {
            refRBSheet.current.close()
            onDeletePress()
          }}
        />
      )}
      {isCurrentUser && (
        <LikesUsersSheet
          ref={likesSheet}
          likesCount={likesCount}
          postId={post_id}
          setPaused={(value) => setPaused(value)}
        />
      )}
      {!isCurrentUser && <ReportSheet ref={reportSheet} postId={post_id} />}
      <ActionSheet
        ref={questionBlockReport}
        options={[
          translation("BLOCK.REPORT_CONTENT"),
          translation("BLOCK.BLOCK_USER"),
          translation("GENERAL.CANCEL"),
        ]}
        cancelButtonIndex={2}
        destructiveButtonIndex={1}
        onPress={(index) => {
          /* do something */
          switch (index) {
            case 0:
              reportSheet?.current.open()
              break
            case 1:
              alert(translation("BLOCK.SUCCESS"))
              NavigationService.navigateAndReset("BottomTabNavigator")

              break
          }
        }}
      />
      {buffering ? (
        <AppLoader
          size={"large"}
          color={Theme.ui.appSecondaryColor}
          style={ContentStyles.loaderOverlay}
        />
      ) : null}
      <LinearGradient
        start={{ x: 0, y: 0 }}
        end={{ x: 0, y: 1 }}
        colors={gradientColors}
        style={ContentStyles.bottomGradient}
      />
    </View>
  )
}
