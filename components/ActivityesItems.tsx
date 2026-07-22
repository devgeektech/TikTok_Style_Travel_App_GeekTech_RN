import { View, Text, ImageBackground, TouchableOpacity, Linking } from "react-native"
import React from "react"
import { CachedImage } from "./CachedImage"
import {
  Label25Bold,
  Label18,
  Label16,
  Label10,
  Label30Bold,
  Label12,
  Label14,
  Label16Bold,
} from "./Text"
import Theme from "@styles/Theme"
import { ActivityStyle as styles } from "@styles/ActivityStyle"
import { useLanguageHelper } from "@helpers/LanguageHelper"
import { useSelector } from "react-redux"
import { UserSelector } from "@redux/user/UserSelector"
import { setCurrency, time_convert } from "@helpers/UtilsHelper"

interface IPropTypes {
  item?: any
  index: Number
}

const ActivityesItems = ({ item, index }: IPropTypes) => {
  const language = useSelector(UserSelector.userLanguage)
  const { translation } = useLanguageHelper()

  const checkActivity = () => {
    Linking.openURL(item?.url)
  }
  return (
    <View style={styles.headerContainer({ index })}>
      <View style={styles.backgroundView}>
        <ImageBackground
          resizeMode="stretch"
          style={styles.imageView}
          source={{ uri: item?.discover_image }}
        >
          <View style={styles.playView}>
            {/* <TouchableOpacity activeOpacity={0.5} onPress={() => {}}>
              <CachedImage
                source={require("@assets/images/play_icon.png")}
                resizeMode="cover"
                style={styles.playIconImage}
              />
            </TouchableOpacity> */}
          </View>
          <View style={styles.detailsView}>
            <Label18 numberOfLines={2} style={styles.deailsText}>
              {language == "es" ? item?.name_es : item?.name_en}
            </Label18>
          </View>
        </ImageBackground>
      </View>

      <View style={styles.itemSubContainer}>
        <View style={styles.circleView}>
          <Label18 style={{ color: Theme.ui.inputBorderColor, letterSpacing: -0.015 }}>{`${
            item?.score
          }/${item?.score > 5 ? 10 : 5}`}</Label18>
        </View>
        <View style={styles.videoDetailsView}>
          <Label16 style={styles.timeDurationText}>
            {item?.duration == 0 ? "0m" : time_convert(item?.duration)}
          </Label16>

          {/* <Label10 style={styles.saveText}>{translation("SPOTPROFILE.SAVE_WISHLIST")}</Label10> */}
        </View>

        <View style={styles.amountView}>
          <Label16 style={styles.cityText}>
            {item?.activity_lang == "es" ? `Spanish` : "English"}
          </Label16>
          {item?.original_price < item?.minimum_price ? (
            <Label10 style={styles.discountText}>{`${item?.original_price}${setCurrency(
              item?.currency || "EUR",
            )}\n(${(item?.minimum_price * 100) / item?.original_price - 100}%)`}</Label10>
          ) : null}

          <Label25Bold style={styles.amountText} numberOfLines={1}>
            {item?.minimum_price !== 0
              ? `${item?.minimum_price || 0}${setCurrency(item?.currency || "EUR")}`
              : "¡Free!"}
          </Label25Bold>
        </View>

        <View style={styles.buttonDetailsView}>
          <Label12 style={styles.opinionsText}>{`${item?.reviews} ${translation(
            "SPOTPROFILE.OPINIONS",
          )}`}</Label12>
          <View style={styles.freeView}>
            <Label10
              style={{
                color: Theme.text.labelEmerald,
                marginBottom: 5,
                lineHeight: 12,
                letterSpacing: -0.015,
              }}
            >
              {translation("SPOTPROFILE.FREE_CANCELLATION")}
            </Label10>
            <TouchableOpacity
              style={[styles.seeButton, { paddingVertical: 8 }]}
              onPress={() => checkActivity()}
            >
              <Label16Bold
                style={{ color: Theme.custom.white, lineHeight: 19, letterSpacing: -0.3 }}
              >
                {translation("SPOTPROFILE.CHECK_ACTIVITY")}
              </Label16Bold>
            </TouchableOpacity>
          </View>
        </View>
      </View>
    </View>
  )
}

export default ActivityesItems
