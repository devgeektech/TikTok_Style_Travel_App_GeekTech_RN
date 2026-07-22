import React, { useState, useCallback, useEffect, useRef } from "react"
import { SafeAreaa } from "@components"
import { DiscoverStyles as styles } from "@styles/DiscoverStyles"
import { AppStatuBar } from "@components/AppStatusBar"
import { ScrollView, RefreshControl } from "react-native"
import DiscoverHeader from "./components/DiscoverHeader"
import DiscoverReel from "./components/DiscoverReel"
import MyCommunity from "./components/MyCommunity"
import TrendingNow from "@components/TrendingNow"
import OverlaySpinner from "react-native-loading-spinner-overlay"
import Theme from "@styles/Theme"
import { useDispatch, useSelector } from "react-redux"
import { notificationProgress } from "@redux/notifications/NotificationActions"
import {
  getProfileProgress,
  resetSearchDestiationTravellers,
  saveFcmToken,
  searchDestinationTravellers,
  getMyLikes,
  changeLanguageState,
} from "@redux/user/UserActions"
import { UserSelector } from "@redux/user/UserSelector"
import { categoriesSelectors } from "@redux/categories/CategorySelectors"
import { SearchedTabs } from "@components/SearchedTabs/SearchedTabs"
import { customDebounce } from "@helpers/common"
import { spotProfileSelector } from "@redux/spotProfile/SpotProfileSlector"
import { getWishlistsData } from "@redux/wishlist/WishlistActions"
import {
  getCities,
  getCityTopTravellers,
  getCountries,
  getCountryCountryRegions,
  getSpotProfileCategoryReel,
  refreshCountries,
} from "@redux/spotProfile/SpotProfileActions"
import { loadCommunity, refreshCommunity } from "@redux/community/CommunityActions"
import { categoryProgress, getMusicCategories } from "@redux/categories/CategoryActions"
import { postSelectors } from "@redux/posts/PostSelectors"
import { getUserAlbums } from "@redux/albums/AlbumsActions"
import { useScrollToTop } from "@react-navigation/native"
import dynamicLinks from "@react-native-firebase/dynamic-links"
import { useNavigation } from "@react-navigation/native"
import { getTrip } from "@redux/trips/TripsActions"
import { getUserCountries, getContinets } from "@redux/passport/PassportAction"
import { getNearByLock, getVideobyPostId } from "@redux/posts/PostActions"
import { communitySelectors } from "@redux/community/CommunitiesSelector"
import { useFocusEffect } from "@react-navigation/core"
import { useBottomTabBarHeight } from "@react-navigation/bottom-tabs"
import { useLanguageHelper } from "@helpers/LanguageHelper"
import ChangeLanguage from "@modules/Profile/setting/ChangeLanguage"
import StorageHelper from "@helpers/StorageHelper"
import { useAmplitude } from "@hooks/useAmplitude"
import TrendingDestination from "./components/TrendingDestination"

const VIDEO_URL = "https://beder.app/video?"
const DiscoverScreen = () => {
  const [showSearchUi, setSearchUi] = useState(false)
  const [searchText, setSearchText] = useState("")
  const { communities } = useSelector((state: any) => state)
  const ref = React.useRef(null)
  const categoriesLoading = useSelector(categoriesSelectors.categoryLoading)
  const trendingLoading = useSelector(postSelectors.trendingLoading)
  const countriesRefreshing = useSelector(spotProfileSelector.countriesRefreshing)
  const { progress: communitiesLoading } = communities?.communitiesState || {}
  const communityRefreshing = useSelector(communitySelectors.communityRefreshing)
  const loading = useSelector(UserSelector.loading)
  const user = useSelector(UserSelector.currentUser)

  const searchLoading = useSelector(UserSelector.searchLoading)
  const spotProfileLoading = useSelector(spotProfileSelector.spotProfileLoading)
  const childRef = useRef()
  const dispatch = useDispatch()
  const navigation = useNavigation()
  const tabBarHeight = useBottomTabBarHeight()
  const [ampInstance] = useAmplitude()

  useEffect(() => {
    dispatch(getCountries())
    // country_id, region_id, city_id, province_id, category_id
    dispatch(searchDestinationTravellers("Barcelona"))
    dispatch(loadCommunity())
    dispatch(categoryProgress())
    dispatch(getMusicCategories())
    dispatch(getProfileProgress())
    dispatch(saveFcmToken())
    dispatch(getWishlistsData())
    dispatch(getUserAlbums())
    dispatch(getMyLikes())
    dispatch(getUserCountries())
    dispatch(getContinets())
    dispatch(getNearByLock())

    const getParameterFromUrl = (url, parm) => {
      var re = new RegExp(".*[?&]" + parm + "=([^&]+)(&|$)")
      var match = url.match(re)
      return match ? match[1] : ""
    }
    dynamicLinks()
      .getInitialLink()
      .then(async ({ url }: any) => {
        if (url) {
          if (url.includes(VIDEO_URL)) {
            let post_id = url.split(VIDEO_URL)[1].replace("post_id=", "")
            dispatch(getVideobyPostId({ post_id: Number(post_id), onlyVertical: true }))
          } else {
            const tripId = getParameterFromUrl(url, "tripId")
            dispatch(getTrip({ trip_id: tripId, shouldNavigate: true }))
          }
        }
      })

    StorageHelper.getItem(StorageHelper.StorageKeys.LOCALE).then((res) => {
      if (res) {
        dispatch(changeLanguageState(res))
      }
    })

    // const unsubscribe = dynamicLinks().onLink(handleDynamicLink);
    // return () => unsubscribe();
  }, [])

  useFocusEffect(
    useCallback(() => {
      dispatch(notificationProgress())
    }, []),
  )

  const { translation } = useLanguageHelper()

  const onSearch = useCallback(
    (text: string) => {
      if (!showSearchUi && text?.length >= 1) setSearchUi(true)
      else if (showSearchUi && text?.length <= 0) setSearchUi(false)

      if (text !== "" && text?.length >= 3) {
        customDebounce(dispatch(searchDestinationTravellers(text)), 500)
        ampInstance.logEvent("DESTINATION_SEARCH", {
          user_id: user.user_id,
          username: user.username,
          event_trigger_from: "Discover screen destinations / travellers",
          data: {
            search_term: text,
          },
        })
      } else {
        dispatch(resetSearchDestiationTravellers())
      }
    },
    [showSearchUi],
  )
  const resetFields = () => {
    setTimeout(() => {
      setSearchUi(false)
      dispatch(resetSearchDestiationTravellers())
      setSearchText("")
      childRef?.current?.resetChildField()
    }, 1000)
  }

  const RenderSearchOrDiscover = useCallback(() => {
    if (showSearchUi) return <SearchedTabs resetFields={resetFields} />

    return (
      <>
        <TrendingDestination />
        <MyCommunity />
        <DiscoverReel />
        <TrendingNow title={translation("HOME.TRENDINGNOW")} showGeneralCategory={true} />
      </>
    )
  }, [showSearchUi])
  useScrollToTop(ref)
  const onRefresh = () => {
    dispatch(refreshCountries())
    dispatch(refreshCommunity())
  }
  const handleScroll = (event) => {
    console.log(event.nativeEvent.contentOffset.y)
  }
  return (
    <SafeAreaa edges={["top"]} style={styles.safeArea}>
      <AppStatuBar />
      <ScrollView
        showsVerticalScrollIndicator={false}
        ref={ref}
        keyboardShouldPersistTaps="handled"
        refreshControl={
          <RefreshControl
            refreshing={communityRefreshing || countriesRefreshing}
            onRefresh={onRefresh}
          />
        }
      >
        <DiscoverHeader
          ref={childRef}
          searchUser={onSearch}
          onChangeText={(text) => {
            onSearch(text)
          }}
          showingSearchUi={showSearchUi}
          searchText={searchText}
          setSearchText={setSearchText}
        />
        <RenderSearchOrDiscover />
      </ScrollView>
      {/* <OverlaySpinner
        color={Theme.ui.appSecondaryColor}
        visible={
          categoriesLoading ||
          communitiesLoading ||
          loading ||
          // spotProfileLoading ||
          trendingLoading
        } 
      /> */}
    </SafeAreaa>
  )
}

export default DiscoverScreen
