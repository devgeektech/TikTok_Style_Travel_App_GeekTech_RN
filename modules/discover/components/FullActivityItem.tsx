import { View, Text, ImageBackground, TouchableOpacity, Dimensions, Linking } from "react-native"
import React from "react"
import { CachedImage } from "@components/CachedImage"
import {
  Label10,
  Label12,
  Label16,
  Label18,
  Label25Bold,
  Label22Bold,
  Label11,
} from "@components/Text"
import Theme from "@styles/Theme"
import { FullActivityStyles as styles } from "@styles/FullActivityStyles"
import { useSelector } from "react-redux"
import { UserSelector } from "@redux/user/UserSelector"
import { useLanguageHelper } from "@helpers/LanguageHelper"
import { setCurrency, time_convert } from "@helpers/UtilsHelper"

interface IPropTypes {
  onPressPlay: () => void
  data?: null
}

const FullActivityItem = (props: IPropTypes) => {
  const language = useSelector(UserSelector.userLanguage)
  const { translation } = useLanguageHelper()
  const seeAvailabilty = (item) => {
    Linking.openURL(item?.url)
  }
  return (
    <View style={styles.itemContainer}>
      <ImageBackground
        resizeMode="cover"
        style={styles.imageView}
        source={
          props?.data?.spot_image
            ? { uri: props?.data?.spot_image }
            : require("@assets/EN/introslider2_en.png")
        }
      >
        <View style={styles.playView}>
          {/* <TouchableOpacity activeOpacity={0.5} onPress={props.onPressPlay}>
            <CachedImage
              source={require("@assets/images/play_icon.png")}
              style={styles.playIconImage}
            />
          </TouchableOpacity> */}
        </View>
        <View style={styles.detailsView}>
          <Label25Bold style={styles.deailsText} numberOfLines={2}>
            {language === "en" ? props?.data?.name_en || `` : props?.data?.name_es || ``}
          </Label25Bold>
        </View>
      </ImageBackground>

      <View style={styles.itemSubContainer}>
        <View style={styles.circleView}>
          <Label18 style={{ color: Theme.ui.inputBorderColor }}>{`${props?.data?.score}/${
            props?.data?.score > 5 ? 10 : 5
          }`}</Label18>
        </View>
        {/* video total  time duration  view */}
        <View style={styles.videoDetailsView}>
          <Label16 style={styles.timeDurationText}>
            {props?.data?.duration == 0 ? "0m" : time_convert(props?.data?.duration)}
          </Label16>
          {/* <Label10 style={styles.saveText}>{translation("SPOTPROFILE.SAVE_WISHLIST")}</Label10> */}
        </View>
        {/* country or value view */}

        <View style={styles.amountView}>
          <Label16 numberOfLines={3} style={styles.timeDurationText}>
            {props?.data?.activity_lang == "es" ? `Spanish` : "English"}
          </Label16>
          {props?.data?.original_price < props?.data?.minimum_price ? (
            <Label11
              style={{ color: Theme.ui.inputBorder, marginTop: "5%", textAlign: "center" }}
            >{`${props?.data?.original_price}${setCurrency(props?.data?.currency || "EUR")}\n(${
              (props?.data?.minimum_price * 100) / props?.data?.original_price - 100
            }%)`}</Label11>
          ) : null}

          <Label22Bold style={styles.amountText}>
            {props?.data?.minimum_price !== 0
              ? `${props?.data?.minimum_price || 0} ${setCurrency(props?.data?.currency || "EUR")}`
              : "¡Free!"}
          </Label22Bold>
        </View>
        <View style={styles.buttonDetailsView}>
          <Label12 style={styles.opinionsText}>{`${props?.data?.reviews || 0} ${translation(
            "SPOTPROFILE.OPINIONS",
          )}`}</Label12>
          <View style={styles.freeView}>
            <Label10 style={{ color: Theme.text.labelEmerald }}>
              {translation("SPOTPROFILE.FREE_CANCELLATION")}
            </Label10>
            <TouchableOpacity style={styles.seeButton} onPress={() => seeAvailabilty(props?.data)}>
              <Label16 style={{ color: Theme.custom.white }}>
                {translation("SPOTPROFILE.SEE_AVAILABILITY")}
              </Label16>
            </TouchableOpacity>
          </View>
        </View>
      </View>
    </View>
  )
}

export default FullActivityItem
