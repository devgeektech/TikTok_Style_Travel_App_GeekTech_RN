import { AppImage, Label18 } from "@components"
import { DiscoverTabStyles } from "@styles/DiscoverTabStyles"
import React from "react"
import { View, TouchableOpacity, Keyboard } from "react-native"
import { searchUser } from "@redux/user/UserActions"
import { useDispatch, useSelector } from "react-redux"

import { getPlaceSpotProfile } from "@redux/spotProfile/SpotProfileActions"
import { UserSelector } from "@redux/user/UserSelector"
interface Props {
  followers?: Array<any>
  followings?: Array<any>
  profileData?: any
  resetFields: () => void
  from?: string
  item?: any
}

export const TravellersListItem = (props: Props) => {
  const { item } = props
  const dispatch = useDispatch()
  const language = useSelector(UserSelector.userLanguage)

  return (
    <TouchableOpacity
      activeOpacity={0.8}
      onPress={() => {
        Keyboard.dismiss()
        if (props.from == "destinations") {
          let itemData = { ...item }
          itemData.fromDestination = true
          dispatch(getPlaceSpotProfile({ place: itemData, isTrending: false }))
          props?.resetFields()
        } else {
          dispatch(searchUser(props?.profileData?.username))
          props?.resetFields()
        }
      }}
      style={DiscoverTabStyles.travellersListItem}
    >
      {props.from !== "destinations" && (
        <AppImage
          source={{ uri: props.profileData?.thumbnail }}
          style={DiscoverTabStyles.proflieImg}
        />
      )}
      <Label18 style={DiscoverTabStyles.travellerName}>
        {props?.from == "destinations"
          ? item?.description || (language == "es" ? item.spanish_name : item?.english_name)
          : props?.profileData?.username}
      </Label18>
    </TouchableOpacity>
  )
}
