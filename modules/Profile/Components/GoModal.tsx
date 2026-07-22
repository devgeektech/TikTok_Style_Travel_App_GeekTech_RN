import React from "react"
import { TouchableOpacity, View, Dimensions } from "react-native"

import Theme from "@styles/Theme"
import { CachedImage } from "@components/CachedImage"
import { useSelector, useDispatch } from "react-redux"
import { UserSelector } from "@redux/user/UserSelector"
import { getGoLink } from "@redux/user/UserActions"
import { useAmplitude } from "@hooks/useAmplitude"
import { airportSelectors } from "@redux/airports/AirportSelector"

interface IPropTypes {
  isVisible: boolean
  rest?: any
  index?: any
  place?: any
  activityPress?: any
  layout?: any
}

const GoModal = (props: IPropTypes) => {
  const language = useSelector(UserSelector.userLanguage)
  const airportList = useSelector(airportSelectors.airportList)
  const user = useSelector(UserSelector.currentUser)
  const dispatch = useDispatch()
  const [ampInstance] = useAmplitude()
  const { width, height } = Dimensions.get("screen")

  const handleGo = (type) => {
    const locale = language === "en" ? "en-US" : "es-ES"
    const airport_origin = airportList.find((a) => a.airport_id === user?.airport_id)
    if (!airport_origin) {
      alert("Your current location is not set!")
    } else {
      dispatch(
        getGoLink({
          locale,
          originPlace: `${airport_origin?.iata}-iata`,
          place_id: props.rest?.place_id,
          type,
        }),
      )
    }
  }

  const renderCustomActivityView = () => {
    if (
      props?.place?.activity == 1 ||
      props?.place?.custom_activity == 1 ||
      props?.place?.restaurant == 1 ||
      props?.place?.nightlife == 1
    ) {
      return (
        <TouchableOpacity
          style={{
            marginTop: 10,
            alignItems: "center",
            justifyContent: "center",
            borderRadius: 25,
            paddingHorizontal: 5,
          }}
          onPress={() => {
            props.activityPress()
          }}
        >
          <CachedImage
            source={
              props?.place?.custom_activity == 1
                ? require("@assets/images/active_icon.png")
                : props?.place?.restaurant == 1
                ? require("@assets/images/restaurant.png")
                : props?.place?.nightlife == 1
                ? require("@assets/images/party.png")
                : require("@assets/images/activity_icon.png")
            }
            style={{
              width: 50,
              height: 55,
              borderRadius: 25,
            }}
            resizeMode={"cover"}
          />
        </TouchableOpacity>
      )
    }
  }

  return props.isVisible ? (
    <View
      style={{
        backgroundColor: Theme.custom.lightGreebWithBlur,
        borderRadius: 50,
        position: "absolute",
        right: -5,
        top:
          props?.place?.activity == 1 ||
          props?.place?.custom_activity == 1 ||
          props?.place?.restaurant == 1 ||
          props?.place?.nightlife == 1
            ? -props?.layout?.y - props?.layout?.width - 20 - (height > 700 ? 0 : 30)
            : -props?.layout?.y - (height > 700 ? 0 : 30),
      }}
    >
      <TouchableOpacity
        style={{
          marginTop: 10,
          alignItems: "center",
          justifyContent: "center",
          paddingHorizontal: 5,
        }}
        onPress={() => {
          ampInstance.logEvent("SEARCH_FLIGHTS", {
            ...user,
          })
          handleGo("go")
        }}
      >
        <CachedImage
          source={
            language == "es"
              ? require("@assets/images/flights_ES.png")
              : require("@assets/images/flights_EN.png")
          }
          style={{
            width: 50,
            height: 55,
            borderRadius: 25,
          }}
        />
      </TouchableOpacity>
      <TouchableOpacity
        onPress={() => {
          if (props?.place?.hotel == 1) {
            props.activityPress()
          } else {
            ampInstance.logEvent("SEARCH_HOTELS", {
              ...user,
            })
            handleGo("hotel")
          }
        }}
        style={{
          paddingHorizontal: 5,
          marginTop: 10,
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        <CachedImage
          source={
            props?.place?.hotel == 1
              ? require("@assets/images/active_hotal.png")
              : language == "es"
              ? require("@assets/images/hotels_ES.png")
              : require("@assets/images/hotels_EN.png")
          }
          style={{
            width: 50,
            height: 55,
            borderRadius: 25,
          }}
        />
      </TouchableOpacity>
      {renderCustomActivityView()}
      <CachedImage
        source={require("@assets/cricle_icon.png")}
        resizeMode={"stretch"}
        style={{
          width: "100%",
          height: 30,
          marginTop: -15,
        }}
      />
    </View>
  ) : (
    <View />
  )
}

export default GoModal
