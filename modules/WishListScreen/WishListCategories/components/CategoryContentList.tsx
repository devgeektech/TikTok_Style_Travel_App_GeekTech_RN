import React, { useCallback, useEffect, useRef, useState } from "react"
import { View, TouchableOpacity, Dimensions, Linking } from "react-native"
import { WishListCategoriesStyles as styles } from "@styles/WishListCategoriesStyles"
import { PlayButton } from "@components/PlayButton"
import { AppIcon, Label16, CachedImage, CachedBackgroundImage } from "@components"
import Theme from "@styles/Theme"
import Carousel from "react-native-snap-carousel"
import { useNavigation } from "@react-navigation/native"
import { useDispatch, useSelector } from "react-redux"
import { UserSelector } from "@redux/user/UserSelector"

import {
  getSelectedCategory,
  getPriorityCategoryName,
  getRealDataForThreeColumns,
  setCurrency,
  time_convert,
} from "@helpers/UtilsHelper"
import { getGooglePlaceType, isIos } from "@helpers/common"
import { getSpotProfileContent } from "@redux/posts/PostActions"
import {
  Label10,
  Label11,
  Label12,
  Label12Bold,
  Label13,
  Label14,
  Label14Bold,
  Label15,
  Label16Bold,
  Label18Bold,
  Label8,
} from "@components/Text"
import { useLanguageHelper } from "@helpers/LanguageHelper"
import NavigationService from "@navigation/NavigationService"

interface Props {
  onClose: () => void
  data: any
  onItemChange: (index: number, id: number, lat?: number, lng?: number) => void
  selectedCategories: Array<string>
  selectedIndex: number
  selectedItem: number
  language: any
  isCity?: boolean
}
const IMAGE =
  "https://images.unsplash.com/photo-1516483638261-f4dbaf036963?ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&ixlib=rb-1.2.1&auto=format&fit=crop&w=686&q=80"
const CategoryContentList = ({
  onClose,
  data,
  onItemChange,
  selectedCategories,
  selectedIndex,
  selectedItem,
  language,
  isCity,
}: Props) => {
  const keyExtractor = useCallback((item, index) => `${index}`, [])
  let carousel: any = React.useRef(null)
  const getItemLayout = (data, index) => ({
    length: width + 7,
    offset: width + 7 * index,
    index,
  })
  const { translation } = useLanguageHelper()
  const { width } = Dimensions.get("window")
  useEffect(() => {
    try {
      if (isIos()) {
        setTimeout(() => {
          carousel?.current?.snapToItem(selectedIndex, true)
        }, 200)
      } else {
        carousel?.current?.snapToItem(selectedIndex, true)
      }
    } catch (e) {}
  }, [selectedIndex])
  const dispatch = useDispatch()
  const navigation = useNavigation()
  const currentUser = useSelector(UserSelector.currentUser)

  const checkActivity = (item) => {
    Linking.openURL(item)
  }

  const renderActivity = (item: any) => {
    return (
      <View style={styles.activitydataView}>
        <Label16Bold style={styles.labelName} numberOfLines={2}>
          {item?.post?.place?.name || item?.place?.name || item?.name}
        </Label16Bold>
        <TouchableOpacity
          onPress={() => {
            NavigationService.navigate("FullActivityScreen", {
              place: item?.post?.place || item?.place,
            })
          }}
          style={[styles.viewButton, { backgroundColor: Theme.text.label }]}
        >
          <Label13 style={{ color: Theme.custom.white }}>
            {translation("SPOTPROFILE.CHECK_ACTIVITYS")}
          </Label13>
        </TouchableOpacity>
      </View>
    )
  }

  const renderHotel = (item) => {
    const customURI =
      item?.post?.place?.estabilshments[0]?.custom_url ||
      item?.post?.place?.estabilshments[0]?.google_url ||
      item?.place?.estabilshments[0]?.custom_url ||
      item?.place?.estabilshments[0]?.google_url ||
      item?.custom_url ||
      item?.google_url
    const isCustomUrl = item?.post?.place?.estabilshments[0]?.custom_url
      ? true
      : item?.place?.estabilshments[0]?.custom_url
      ? true
      : item?.custom_url
      ? true
      : false
    const rating =
      item?.post?.place?.estabilshments[0]?.rating ||
      item?.place?.estabilshments[0]?.rating ||
      item?.rating
    const getName: any = getTypeName(item)
    const isHotel =
      item?.post?.place?.hotel == 1 || item?.place?.hotel == 1 || getName == "hotel" ? true : false
    const isRestaurant =
      item?.post?.place?.restaurant == 1 || item?.place?.restaurant == 1 || getName == "restaurant"
        ? true
        : false
    const isNightLife =
      item?.post?.place?.nightlife == 1 || item?.place?.nightlife == 1 || getName == "nightlife"
        ? true
        : false

    if (customURI !== "") {
      return (
        <View style={styles.activitydataView}>
          <Label16Bold style={styles.labelName} numberOfLines={2}>
            {item?.post?.place?.name || item?.place?.name || item?.name}
          </Label16Bold>
          <View style={{ flexDirection: "row", width: "100%" }}>
            <View style={{ justifyContent: "space-between", alignItems: "center", marginTop: 5 }}>
              <View style={styles.restaurantCircleView}>
                <Label15 style={{ color: Theme.ui.inputBorderColor }}>{`${rating}/${
                  rating > 5 ? 10 : 5
                }`}</Label15>
              </View>

              <Label10 style={{ textAlign: "center", width: "100%", marginTop: 5 }}>{`${
                item?.post?.place?.estabilshments[0]?.user_ratings_total ||
                item?.place?.estabilshments[0]?.user_ratings_total ||
                item?.user_ratings_total == undefined
                  ? 0
                  : item?.user_ratings_total
              }\nOpinions`}</Label10>
            </View>
            <View style={{ alignSelf: "flex-end", alignItems: "center" }}>
              <View style={[styles.priceContainer, { marginTop: 10 }]}>
                <Label12
                  style={{ color: Theme.ui.gray7, textTransform: "capitalize", marginRight: 5 }}
                >
                  {translation("SPOTPROFILE.PRICE_LEVEL")}
                </Label12>
                <Label16
                  style={{
                    color:
                      item?.post?.place?.estabilshments[0]?.price_level ||
                      item?.place?.estabilshments[0]?.price_level ||
                      item?.price_level == undefined
                        ? 0
                        : item?.price_level > 0
                        ? Theme.ui.inputBorderColor
                        : Theme.ui.gray8,
                  }}
                >
                  {"€"}
                </Label16>
                <Label16
                  style={{
                    color:
                      item?.post?.place?.estabilshments[0]?.price_level ||
                      item?.place?.estabilshments[0]?.price_level ||
                      item?.price_level == undefined
                        ? 0
                        : item?.price_level > 1
                        ? Theme.ui.inputBorderColor
                        : Theme.ui.gray8,
                  }}
                >
                  {"€"}
                </Label16>
                <Label16
                  style={{
                    color:
                      item?.post?.place?.estabilshments[0]?.price_level ||
                      item?.place?.estabilshments[0]?.price_level ||
                      item?.price_level == undefined
                        ? 0
                        : item?.price_level > 2
                        ? Theme.ui.inputBorderColor
                        : Theme.ui.gray8,
                  }}
                >
                  {"€"}
                </Label16>
                <Label16
                  style={{
                    color:
                      item?.post?.place?.estabilshments[0]?.price_level ||
                      item?.place?.estabilshments[0]?.price_level ||
                      item?.price_level == undefined
                        ? 0
                        : item?.price_level > 3
                        ? Theme.ui.inputBorderColor
                        : Theme.ui.gray8,
                  }}
                >
                  {"€"}
                </Label16>
              </View>
              <TouchableOpacity
                onPress={() => {
                  checkActivity(customURI)
                }}
                style={[
                  styles.hotelButton,
                  {
                    backgroundColor:
                      getName == "hotel"
                        ? Theme.text.hotelTextColor
                        : getName == "restaurant"
                        ? Theme.text.restaurantTextColor
                        : getName == "nightlife"
                        ? Theme.text.partyTextColor
                        : Theme.text.label,
                  },
                ]}
              >
                <Label11
                  style={{
                    color:
                      getName == "hotel" || getName == "restaurant"
                        ? isCustomUrl
                          ? Theme.custom.black
                          : Theme.custom.white
                        : Theme.custom.white,
                  }}
                >
                  {isCustomUrl
                    ? isHotel
                      ? translation("CHECK.HOTELS")
                      : isRestaurant
                      ? translation("CHECK.RESTAURANT")
                      : translation("CHECK.PLACE")
                    : translation("CHECK.GMAP")}
                </Label11>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      )
    } else {
      return (
        <View style={[styles.activitydataView, { justifyContent: "center" }]}>
          <View
            style={{
              flexDirection: "row",
              alignItems: "center",
              width: "88%",
              justifyContent: "space-between",
            }}
          >
            <Label16Bold style={styles.labelName} numberOfLines={2}>
              {item?.post?.place?.name || item?.place?.name || item?.name}
            </Label16Bold>
            <View
              style={{
                justifyContent: "space-between",
                alignItems: "center",
                marginTop: 5,
                marginRight: "5%",
              }}
            >
              <View style={styles.restaurantCircleView}>
                <Label15 style={{ color: Theme.ui.inputBorderColor }}>{`${
                  rating == undefined ? 0 : parseInt(rating)
                }/${rating == undefined ? 0 : rating > 5 ? 10 : 5}`}</Label15>
              </View>

              <Label10 style={{ textAlign: "center", width: "100%", marginTop: 5 }}>{`${
                item?.post?.place?.estabilshments[0]?.user_ratings_total ||
                item?.place?.estabilshments[0]?.user_ratings_total ||
                item?.user_ratings_total == undefined
                  ? 0
                  : item?.user_ratings_total
              }\nOpinions`}</Label10>
            </View>
          </View>
        </View>
      )
    }
  }

  const getType = async (item: any) => {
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
      return checkhotel == 1 || checkRestaurant == 1 || checknightLife == 1
    } else {
      return false
    }
  }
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

  const renderCustomActivity = (item: any) => {
    return (
      <View style={styles.activitydataView}>
        <Label16Bold style={styles.labelName} numberOfLines={2}>
          {item?.post?.place?.name || item?.place?.name || language === "en"
            ? item?.name_en
            : item?.name_es}
        </Label16Bold>
        <View style={{ flexDirection: "row" }}>
          <View style={{ justifyContent: "space-between", alignItems: "center", marginTop: 5 }}>
            <View style={styles.restaurantCircleView}>
              <Label12Bold style={{ color: Theme.ui.inputBorderColor }}>{`${
                item?.score ? parseInt(item?.score) : 0
              }/10`}</Label12Bold>
            </View>

            <Label10 style={{ textAlign: "center", width: "100%", marginTop: 5 }}>{`${
              item?.reviews || 0
            }\nOpinions`}</Label10>
          </View>

          {item?.civitatis_activity_id ? (
            <View style={{ justifyContent: "space-between" }}>
              <View style={{ flexDirection: "row", marginTop: 10 }}>
                <Label10>{item?.duration == 0 ? "0" : time_convert(item?.duration)}</Label10>
                <Label10 style={{ marginLeft: 10 }}>
                  {item?.activity_lang == "es" ? `Spanish` : "English"}
                </Label10>
              </View>
              <View style={{ flexDirection: "row", width: "60%" }}>
                <View
                  style={{
                    alignItems: "center",
                    justifyContent: "space-between",
                    alignSelf: "flex-end",
                    width: "30%",
                  }}
                >
                  {item?.original_price < item?.minimum_price ? (
                    <Label8 style={styles.discountText}>{`${item?.original_price}${setCurrency(
                      item?.currency || "EUR",
                    )}\n(${(item?.minimum_price * 100) / item?.original_price - 100}%)`}</Label8>
                  ) : null}

                  <Label12Bold style={styles.amountText}>
                    {item?.minimum_price !== 0
                      ? `${item?.minimum_price || 0} ${setCurrency(item?.currency || "EUR")}`
                      : "¡Free!"}
                  </Label12Bold>
                </View>
                <View style={styles.freeView}>
                  <Label8 style={{ color: Theme.text.labelEmerald }}>
                    {translation("SPOTPROFILE.FREE_CANCELLATION")}
                  </Label8>
                  <TouchableOpacity
                    onPress={() => checkActivity(item?.url)}
                    style={[
                      styles.seeButton,
                      { backgroundColor: Theme.text.activityTextColor, paddingVertical: 8 },
                    ]}
                  >
                    <Label11 style={{ color: Theme.custom.white }}>
                      {translation("SPOTPROFILE.CHECK_ACTIVITY")}
                    </Label11>
                  </TouchableOpacity>
                </View>
              </View>
            </View>
          ) : (
            <TouchableOpacity
              style={[styles.viewButton, { backgroundColor: Theme.text.activityTextColor }]}
            >
              <Label13 style={{ color: Theme.custom.white }}>
                {translation("SPOTPROFILE.CHECK_ACTIVITY")}
              </Label13>
            </TouchableOpacity>
          )}
        </View>
      </View>
    )
  }
  const checkActivityType = (res) => {
    if (
      res?.custom_activity == 1 ||
      res?.hotel == 1 ||
      res?.nightlife == 1 ||
      res?.activity == 1 ||
      res?.restaurant == 1 ||
      res?.estabilshment_id ||
      res?.civitatis_activity_id
    ) {
      return true
    } else {
      return false
    }
  }

  const CategoryContentItem = ({ item }) => {
    if (item.empty == true) return
    const itemData = item?.post?.place ? item?.post?.place : item?.place ? item?.place : item

    if (isCity == true ? !checkActivityType(itemData) : true) {
      const postCategory = item?.post?.posts_by_categories || item?.posts_by_categories
      return (
        <View style={styles.categoryContentItem}>
          <TouchableOpacity style={styles.crossButton}>
            <AppIcon
              icon={{
                name: "ad/close",
                color: Theme.brand.primary,
                size: 30,
              }}
              onPress={onClose}
            />
          </TouchableOpacity>
          <View style={styles.contentView}>
            <CachedBackgroundImage
              style={styles.thumbnailImage}
              imageStyle={styles.radiusImageStyle}
              source={{
                uri: item?.post ? item?.post.thumbnail_url || IMAGE : item?.thumbnail_url || IMAGE,
              }}
            >
              <PlayButton
                onPress={() => {
                  dispatch(
                    getSpotProfileContent({
                      place_id: item?.post?.place_id || item?.place_id,
                      onlyVertical: true,
                      initialPost: item?.post ? item?.post : item,
                      spotData: item,
                    }),
                  )

                  // navigation.navigate("ContentViewScreen", {
                  //   posts: [post],
                  //   user_id: currentUser.user_id,
                  //   profileData: currentUser,
                  //   albumId: post.album_id,
                  //   fromWishlist: true,
                  // })
                }}
                size={20}
              />
            </CachedBackgroundImage>
            <View style={styles.dataView}>
              <View style={styles.categoryImageThumbnail}>
                <CachedImage
                  source={getSelectedCategory(
                    item?.post_id
                      ? getPriorityCategoryName(postCategory, selectedCategories)
                      : item?.type
                      ? getTypeName(item?.type)
                      : item?.typologies
                      ? "custom_activity"
                      : "other",
                  )}
                  style={styles.categoryImageThumbnailStyle}
                />
              </View>

              <Label16 style={styles.locationName} numberOfLines={2}>
                {item?.post?.place?.name || item?.place?.name}
              </Label16>
            </View>
          </View>
        </View>
      )
    } else {
      const imageMark = item?.post_id
        ? getPriorityCategoryName(
            item?.post?.posts_by_categories || item?.posts_by_categories,
            selectedCategories,
          )
        : item?.typologies
        ? "custom_activity"
        : item?.type
        ? getTypeName(item)
        : "other"
      return (
        <View style={styles.categoryContentItem}>
          <TouchableOpacity style={styles.crossButton}>
            <AppIcon
              icon={{
                name: "ad/close",
                color: Theme.brand.primary,
                size: 30,
              }}
              onPress={onClose}
            />
          </TouchableOpacity>
          <View style={styles.contentView}>
            <CachedBackgroundImage
              style={styles.thumbnailImage}
              imageStyle={styles.radiusImageStyle}
              source={{
                uri: item?.post
                  ? item?.post.thumbnail_url || IMAGE
                  : item?.thumbnail_url || item?.spot_image || IMAGE,
              }}
            >
              {item?.civitatis_activity_id ? (
                <CachedImage
                  source={getSelectedCategory("custom_activity")}
                  style={styles.categoryImageThumbnailsStyle}
                />
              ) : (
                <CachedImage
                  source={getSelectedCategory(imageMark)}
                  style={styles.categoryImageThumbnailsStyle}
                />
              )}
            </CachedBackgroundImage>

            {item?.post?.place?.activity == 1 || item?.place?.activity == 1
              ? renderActivity(item)
              : item?.post?.place?.hotel == 1 ||
                item?.place?.hotel == 1 ||
                item?.post?.place?.restaurant == 1 ||
                item?.place?.restaurant == 1 ||
                item?.post?.place?.nightlife == 1 ||
                item?.place?.nightlife == 1 ||
                item?.type
              ? item?.type
                ? getType(item?.type)
                  ? renderHotel(item)
                  : renderHotel(item)
                : renderCustomActivity(item)
              : renderCustomActivity(item)}
          </View>
        </View>
      )
    }
  }

  return (
    <View style={styles.contentList}>
      <Carousel
        ref={carousel}
        // windowSize={1}
        // initialNumToRender={1}
        containerCustomStyle={{
          backgroundColor: Theme.ui.transparentColor,
          width: width,
          height: 100,
        }}
        showsHorizontalScrollIndicator={false}
        data={getRealDataForThreeColumns(data)}
        keyExtractor={keyExtractor}
        horizontal={true}
        itemHeight={100}
        sliderHeight={100}
        maxToRenderPerBatch={getRealDataForThreeColumns(data).length}
        sliderWidth={width}
        loopClonesPerSide={getRealDataForThreeColumns(data).length}
        getItemLayout={getItemLayout}
        itemWidth={width - 60}
        removeClippedSubviews={true}
        renderItem={CategoryContentItem}
        onSnapToItem={(index) => {
          onItemChange(
            index,
            data[index]?.post_id ||
              data[index]?.civitatis_activity_id ||
              data[index]?.estabilshment_id,
          )
        }}
        layout={"default"}
        inactiveSlideScale={1}
        inactiveSlideOpacity={1}
        activeSlideAlignment="center"
      />
    </View>
  )
}

export default CategoryContentList
