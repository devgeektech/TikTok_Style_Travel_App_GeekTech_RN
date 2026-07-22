import { View, ImageBackground, TouchableOpacity, Linking } from "react-native"
import React from "react"
import { CachedImage } from "./CachedImage"
import {
  Label18,
  Label16,
  Label12,
  Label13Bold,
  Label16Bold,
  Label11Light,
  Label14,
  Label14Bold,
} from "./Text"
import Theme from "@styles/Theme"
import { ActivityStyle as styles } from "@styles/ActivityStyle"
import { useLanguageHelper } from "@helpers/LanguageHelper"
interface IPropTypes {
  item?: any
  index: Number
  isHotel?: boolean
}

const RestaurantssItems = ({ item, index, isHotel }: IPropTypes) => {
  const { translation } = useLanguageHelper()

  const bookingRoom = (data) => {
    if (data?.custom_url !== "") {
      Linking.openURL(data?.custom_url)
    } else if (data?.google_url !== "") {
      Linking.openURL(data?.google_url)
    }
  }
  return (
    <View style={styles.headerSubContainer({ index })}>
      <View style={styles.backgroundView}>
        <ImageBackground
          resizeMode="cover"
          style={styles.imageView}
          source={item?.spot_image ? { uri: item?.spot_image } : require("@assets/coverPhoto.png")}
        >
          <View style={styles.playView}>
            {/* <TouchableOpacity activeOpacity={0.5} onPress={() => {}}>
              <CachedImage
                source={require("@assets/images/play_icon.png")}
                style={styles.playIconImage}
              />
            </TouchableOpacity> */}
          </View>
          <View style={styles.detailsView}>
            <Label18 numberOfLines={2} style={styles.deailsText}>
              {item?.name}
            </Label18>
            <View style={styles.restaurantCircleView}>
              <Label18 style={{ color: Theme.ui.inputBorderColor }}>{`${item?.rating}/${
                item?.rating > 5 ? 10 : 5
              }`}</Label18>
            </View>
          </View>
        </ImageBackground>
      </View>

      <View style={[styles.subContainer, { justifyContent: "space-between" }]}>
        <View style={styles.bottomSubContainer}>
          <View style={styles.priceContainer}>
            <Label12 style={styles.priceLabelText}>
              {translation("SPOTPROFILE.PRICE_LEVEL")}
            </Label12>
            <View
              style={{
                flexDirection: "row",
                marginLeft: 5,
                display: "flex",
              }}
            >
              <Label16Bold
                style={{
                  color: item?.price_level > 0 ? Theme.ui.inputBorderColor : Theme.ui.gray8,
                  lineHeight: 19,
                  letterSpacing: -0.015,
                }}
              >
                {"€"}
              </Label16Bold>
              <Label16Bold
                style={{
                  color: item?.price_level > 1 ? Theme.ui.inputBorderColor : Theme.ui.gray8,
                }}
              >
                {"€"}
              </Label16Bold>
              <Label16Bold
                style={{
                  color: item?.price_level > 2 ? Theme.ui.inputBorderColor : Theme.ui.gray8,
                }}
              >
                {"€"}
              </Label16Bold>
              <Label16Bold
                style={{
                  color: item?.price_level > 3 ? Theme.ui.inputBorderColor : Theme.ui.gray8,
                }}
              >
                {"€"}
              </Label16Bold>
            </View>
          </View>
          <View style={{ width: "60%" }}>
            <Label11Light
              style={styles.opinionsLabel}
            >{`${item?.user_ratings_total} Opinions`}</Label11Light>
          </View>
        </View>
        <View style={{ flexDirection: "row", justifyContent: "space-between", marginBottom: "5%" }}>
          <View style={styles.wishListView}>
            {/* <Label13Bold style={{ color: Theme.ui.inputBorderColor, width: "60%", lineHeight: 15 }}>
              {translation("SPOTPROFILE.SAVE_WISHLIST")}
            </Label13Bold> */}
          </View>
          <TouchableOpacity
            style={[styles.bookButton, { paddingVertical: 12 }]}
            onPress={() => bookingRoom(item)}
          >
            <Label14Bold style={{ color: Theme.custom.white, letterSpacing: -0.3, lineHeight: 16 }}>
              {isHotel
                ? translation("SPOTPROFILE.BOOK_ROOM")
                : translation("SPOTPROFILE.BOOK_TABLE")}
            </Label14Bold>
          </TouchableOpacity>
        </View>
      </View>
    </View>
  )
}

export default RestaurantssItems
