import React from "react"
import { View, Image, Text, TouchableOpacity, Dimensions, Linking } from "react-native"
import {
  Label10,
  Label12,
  Label13,
  Label15Bold,
  Label16Bold,
  Label18Bold,
  Label25Bold,
} from "@components/Text"
import { CachedImage } from "@components/CachedImage"
import { useLanguageHelper } from "@helpers/LanguageHelper"
import Theme from "@styles/Theme"
import { UserSelector } from "@redux/user/UserSelector"
import { useSelector } from "react-redux"
import { setCurrency, time_convert } from "@helpers/UtilsHelper"

interface IPropTypes {
  isVisible: boolean
  rest?: any
  place?: any
  layout?: any
}

const TripModal = (props: IPropTypes) => {
  const { translation } = useLanguageHelper()
  const language = useSelector(UserSelector.userLanguage)
  const d = new Date()
  let day = d.getDay()
  const { width, height } = Dimensions.get("screen")
  const customActivityData = [{}, {}]

  const getOpenTime = () => {
    switch (day) {
      case 0:
        return props?.place?.estabilshments[0].open_hours_sunday
        break
      case 1:
        return props?.place?.estabilshments[0].open_hours_monday
        break
      case 2:
        return props?.place?.estabilshments[0].open_hours_tuesday
        break
      case 3:
        return props?.place?.estabilshments[0].open_hours_wednesday
        break
      case 4:
        return props?.place?.estabilshments[0].open_hours_thursday
        break
      case 5:
        return props?.place?.estabilshments[0].open_hours_friday
        break
      case 6:
        return props?.place?.estabilshments[0].open_hours_saturday
        break
    }
  }

  const goToMap = () => {
    if (props?.place?.estabilshments[0]?.custom_url == "") {
      if (props?.place?.estabilshments[0]?.google_url !== "") {
        Linking.openURL(props?.place?.estabilshments[0]?.google_url)
      } else if (props?.place?.google_url) {
        Linking.openURL(props?.place?.google_url)
      }
    } else {
      Linking.openURL(props?.place?.estabilshments[0]?.custom_url)
    }
  }
  return props?.isVisible ? (
    <View
      style={{
        position: "absolute",
        right: width * 0.215,
        top:
          props?.place?.hotel == 1
            ? -width * 0.32
            : props?.place?.custom_activity == 1
            ? -width * 0.28
            : -width * 0.35,
      }}
    >
      {props?.place?.custom_activity == 1 ? (
        props?.place?.custom_activities?.length !== undefined ||
        props?.place?.custom_activities?.length !== 0 ? (
          props?.place?.custom_activities?.map((item, index) => (
            <View
              style={{
                backgroundColor: "#ffffff",
                borderColor: "#00F3CD",
                borderRadius: 10,
                borderWidth: 2,
                marginTop: 10,
                padding: 8,
                width: width * 0.6,
              }}
            >
              {index == 0 ? (
                <Image
                  style={{
                    width: 17,
                    height: 22,
                    position: "absolute",
                    bottom: height * 0.1 - (height > 700 ? 10 : 0),
                    right: -width * 0.06,
                    transform: [{ rotate: "90deg" }],
                  }}
                  resizeMode={"contain"}
                  source={
                    props?.place.restaurant == 1
                      ? require("@assets/images/restaurantPolygon.png")
                      : props?.place?.hotel == 1
                      ? require("@assets/images/hotalPolygon.png")
                      : props?.place?.nightlife == 1
                      ? require("@assets/images/partyPolygon.png")
                      : require("@assets/images/activityPolygon.png")
                  }
                />
              ) : null}

              <Label16Bold numberOfLines={2} style={{ color: "#49D3BE" }}>
                {language == "es" ? item?.name_es || "" : item?.name_en || ""}
              </Label16Bold>
              <View
                style={{
                  flexDirection: "row",
                  justifyContent: "space-between",
                  alignItems: "center",
                  width: "90%",
                  marginHorizontal: "5%",
                }}
              >
                <View
                  style={{
                    width: 55,
                    height: 55,
                    borderRadius: 55,
                    borderWidth: 2,
                    borderColor: "#00F3CD",
                    justifyContent: "center",
                    alignItems: "center",
                  }}
                >
                  <Label18Bold style={{ color: "#00F3CD" }}>{`${item?.score || 0}/ ${
                    item?.score || 0 > 5 ? 10 : 5
                  }`}</Label18Bold>
                </View>
                <View
                  style={{
                    marginLeft: 5,
                    marginVertical: 5,
                    height: 45,
                    justifyContent: "space-between",
                  }}
                >
                  <Label12 style={{ color: "#828282" }}>
                    <Image
                      style={{ width: 15, height: 15 }}
                      resizeMode="contain"
                      source={require("../../../assets/images/timer_icon.png")}
                    />
                    {item?.duration == 0 ? "0" : time_convert(item?.duration)}
                  </Label12>
                  <Label12 style={{ color: "#828282" }}>
                    <Image
                      style={{ width: 15, height: 15 }}
                      source={require("../../../assets/images/message_icon.png")}
                    />
                    {item.activity_lang == "es" ? `Spanish` : "English"}
                  </Label12>
                </View>

                <Text style={{ marginHorizontal: 5, color: "#00F3CD", fontSize: 30 }}>
                  {item?.minimum_price !== 0
                    ? `${item?.minimum_price || 0} ${setCurrency(item?.currency || "EUR")}`
                    : "¡Free!"}
                </Text>
              </View>
              <TouchableOpacity
                style={{
                  width: "70%",
                  marginHorizontal: "15%",
                  paddingVertical: 8,
                  backgroundColor: Theme.text.activityTextColor,
                  alignItems: "center",
                  justifyContent: "center",
                  borderRadius: 10,
                  marginVertical: 8,
                  borderWidth: 1,
                  borderColor: Theme.custom.travellerContainer,
                }}
                onPress={() => {
                  if (item?.url !== "") {
                    Linking.openURL(item.url)
                  }
                }}
              >
                <Label15Bold
                  style={{
                    color: Theme.text.labelWhite,
                    lineHeight: 18,
                  }}
                >
                  {translation("CHECK.ACTIVITY")}
                </Label15Bold>
              </TouchableOpacity>
            </View>
          ))
        ) : (
          <View />
        )
      ) : props?.place?.estabilshments ? (
        <View
          style={{
            backgroundColor: "#ffffff",
            borderColor: "#00F3CD",
            borderRadius: 10,
            borderWidth: 2,
            marginTop: 10,
            padding: 8,
            width: width * 0.6,
          }}
        >
          <Image
            style={{
              width: 17,
              height: 22,
              position: "absolute",
              alignSelf: "center",
              bottom:
                props?.place?.hotel == 1
                  ? height * 0.17 - (height > 700 ? height * 0.055 : 0)
                  : props?.place?.nightlife == 1 || props?.place?.restaurant == 1
                  ? height * 0.175 - (height > 700 ? height * 0.07 : 0)
                  : height * 0.2 - (height > 700 ? height * 0.055 : 0),
              right: -width * 0.06,
              transform: [{ rotate: "90deg" }],
            }}
            resizeMode={"contain"}
            source={
              props?.place?.restaurant == 1
                ? require("@assets/images/restaurantPolygon.png")
                : props?.place?.hotel == 1
                ? require("@assets/images/hotalPolygon.png")
                : props?.place?.nightlife == 1
                ? require("@assets/images/partyPolygon.png")
                : require("@assets/images/activityPolygon.png")
            }
          />

          <Label16Bold numberOfLines={2} style={{ color: "#49D3BE" }}>
            {props?.place?.estabilshments[0]?.name || ""}
          </Label16Bold>
          <View
            style={{
              marginTop: 10,
            }}
          >
            <View
              style={{
                width: "90%",
                marginHorizontal: "5%",
                flexDirection: "row",
                justifyContent: "space-between",
              }}
            >
              <View style={{ width: "40%" }}>
                <View
                  style={{
                    width: width * 0.12,
                    height: width * 0.12,
                    borderRadius: width * 0.12,
                    borderWidth: 2,
                    borderColor: "#00F3CD",
                    justifyContent: "center",
                    alignItems: "center",
                  }}
                >
                  <Label13 style={{ color: "#00F3CD" }}>{`${
                    props?.place?.estabilshments[0]?.rating || 0
                  }/ ${props?.place?.estabilshments[0]?.rating > 5 ? 10 : 5}`}</Label13>
                </View>
                <Label10
                  style={{ color: "#828282" }}
                >{`${props?.place?.estabilshments[0]?.user_ratings_total} Opnions`}</Label10>
              </View>
              <View style={{ justifyContent: "space-between" }}>
                <View
                  style={{
                    flexDirection: "row",
                    alignItems: "center",
                  }}
                >
                  <Label12 style={{ color: "#828282" }}>Price level</Label12>
                  <View
                    style={{
                      flexDirection: "row",
                      alignItems: "center",
                    }}
                  >
                    <Label25Bold
                      style={{
                        color:
                          props?.place?.estabilshments[0]?.price_level > 0 ? "#00F3CD" : "#DBDBDB",
                      }}
                    >
                      {"€"}
                    </Label25Bold>
                    <Label25Bold
                      style={{
                        color:
                          props?.place?.estabilshments[0]?.price_level > 1 ? "#00F3CD" : "#DBDBDB",
                      }}
                    >
                      {"€"}
                    </Label25Bold>
                    <Label25Bold
                      style={{
                        color:
                          props?.place?.estabilshments[0]?.price_level > 2 ? "#00F3CD" : "#DBDBDB",
                      }}
                    >
                      {"€"}
                    </Label25Bold>
                    <Label25Bold
                      style={{
                        color:
                          props?.place?.estabilshments[0]?.price_level > 3 ? "#00F3CD" : "#DBDBDB",
                      }}
                    >
                      {"€"}
                    </Label25Bold>
                  </View>
                </View>
                {props?.place?.estabilshments[0]?.formatted_phone_number !== 0 ? (
                  <View
                    style={{
                      flexDirection: "row",
                      alignItems: "center",
                    }}
                  >
                    <CachedImage
                      style={{ width: 10, height: 10, marginRight: 2 }}
                      source={require("../../../assets/callIcon.png")}
                      resizeMode="contain"
                    />
                    <Label12
                      style={{
                        color: Theme.text.gMapTextColor,
                        textDecorationLine: "underline",
                        lineHeight: 14,
                      }}
                    >
                      {props?.place?.estabilshments[0]?.formatted_phone_number}
                    </Label12>
                  </View>
                ) : (
                  <View />
                )}
              </View>
            </View>
            <View style={{ width: "100%", marginTop: 10 }}>
              {props?.place?.hotel == 0 && (
                <Label12 style={{ color: "#575757" }}>{getOpenTime()}</Label12>
              )}
              {props?.place?.estabilshments[0]?.custom_text ? (
                <View style={{ width: "100%", flexDirection: "row", marginTop: 5 }}>
                  <CachedImage
                    style={{ width: 15, height: 15, marginRight: 5 }}
                    source={require("../../../assets/images/active_message.png")}
                  />
                  <Label12 numberOfLines={2} style={{ color: "#828282", width: "80%" }}>
                    {props?.place?.estabilshments[0]?.custom_text}
                  </Label12>
                </View>
              ) : (
                <View />
              )}
            </View>
          </View>
          <TouchableOpacity
            style={{
              width: "70%",
              marginHorizontal: "15%",
              paddingVertical: 8,
              backgroundColor:
                props?.place?.custom_activity == 1
                  ? Theme.text.activityTextColor
                  : props?.place?.estabilshments[0]?.custom_url !== ""
                  ? props?.place?.restaurant == 1
                    ? Theme.text.restaurantTextColor
                    : props?.place?.hotel == 1
                    ? Theme.text.hotelTextColor
                    : Theme.text.partyTextColor
                  : Theme.text.gMapTextColor,
              alignItems: "center",
              justifyContent: "center",
              borderRadius: 10,
              marginVertical: 8,
              borderWidth: 1,
              borderColor: Theme.custom.travellerContainer,
            }}
            onPress={() => goToMap()}
          >
            <Label15Bold
              style={{
                color:
                  props?.place?.nightlife == 1 || props?.place?.custom_activity == 1
                    ? Theme.text.labelWhite
                    : props?.place?.estabilshments[0]?.custom_url !== ""
                    ? Theme.text.labelDark
                    : Theme.text.labelWhite,
                lineHeight: 18,
              }}
            >
              {props?.place?.custom_activity == 1
                ? translation("CHECK.ACTIVITY")
                : props?.place?.restaurant == 1
                ? props?.place?.estabilshments[0]?.custom_url !== ""
                  ? translation("CHECK.RESTAURANT")
                  : translation("CHECK.GMAP")
                : props?.place?.hotel == 1
                ? props?.place?.estabilshments[0]?.custom_url !== ""
                  ? translation("CHECK.HOTELS")
                  : translation("CHECK.GMAP")
                : props?.place?.nightlife == 1
                ? props?.place?.estabilshments[0]?.custom_url !== ""
                  ? translation("CHECK.PLACE")
                  : translation("CHECK.GMAP")
                : translation("CHECK.GMAP")}
            </Label15Bold>
          </TouchableOpacity>
        </View>
      ) : (
        <View />
      )}
    </View>
  ) : (
    <View />
  )
}

export default TripModal
