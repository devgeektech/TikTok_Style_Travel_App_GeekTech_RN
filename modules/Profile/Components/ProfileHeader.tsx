import { ProfileBanner } from "./ProfileBanner"

import earthImage from "@assets/images/mapUnSelected.png"
import {
  Input,
  AppImage,
  AppIcon,
  AppButton,
  BackButton,
  CachedBackgroundImage,
  Label19Bold,
  CachedImage,
} from "@components"
import NavigationService from "@navigation/NavigationService"
import Theme from "@styles/Theme"
import { ProfileStyle } from "@styles/profile"
import React, { useState } from "react"
import { View, StyleSheet, Keyboard, Text } from "react-native"
import Hyperlink from "react-native-hyperlink"
import { useDispatch, useSelector } from "react-redux"
import { Heading4, Label15 } from "@components/Text"
import { UserSelector } from "@redux/user/UserSelector"
import { PassportSelector } from "@redux/passport/PassportSelector"
import { updateBio, setRealName } from "@redux/user/UserActions"
import MyPassportMap from "../Passport/components/MyPassportMap"
import { TouchableOpacity } from "react-native-gesture-handler"
import { useLanguageHelper } from "@helpers/LanguageHelper"
export const ProfileHeader = ({
  navigate,
  onEditPress,
  isEditing = false,
  searchUser,
  searchText = "",
  user_id,
  onSavePress,
  onChangeText,
  setIsEditing,
  nameEditing,
  setNameEditing,
}: any): any => {
  const [about, setAbout] = useState("")
  const currentUser = useSelector(UserSelector.currentUser)
  const searchedUser = useSelector(UserSelector.searchedUser)
  const isCurrentUser = user_id === currentUser?.user_id
  const [fullName, setFullName] = useState("")
  const UserCountries = useSelector(PassportSelector.UserCountries)
  const otherUserCountries = useSelector(UserSelector.otherUserCountries)
  const dispatch = useDispatch()
  const onSubmitEditing = (e) => {
    Keyboard.dismiss()
  }
  const onKeyPress = ({ nativeEvent }) => {
    console.log("nativeEvent  ", nativeEvent)
    if (nativeEvent.key === "Enter") {
      // submit code
    }
  }

  const { translation } = useLanguageHelper()

  return (
    <>
      <View
        style={{
          flex: 1,
          flexDirection: "row",
          // justifyContent: "space-between",
          position: "relative",
          zIndex: 1,
        }}
      >
        <View
          style={{
            flex: 0.5,
            //paddingLeft: 15,
            position: "relative",
          }}
        >
          {isCurrentUser ? (
            <View style={ProfileStyle.emptyContainer}></View>
          ) : (
            <View
              style={{
                width: 50,
                height: 50,
                justifyContent: "center",
              }}
            >
              <BackButton onPress={() => NavigationService.goBack()} />
            </View>
          )}
        </View>
        <View
          style={{
            flex: 1,
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          <Label19Bold style={ProfileStyle.userNameText} numberOfLines={2}>
            {isCurrentUser ? currentUser.username : searchedUser.username}
          </Label19Bold>
        </View>
        <View style={{ flex: 0.5, paddingRight: 15, alignItems: "flex-end" }}>
          {isCurrentUser ? (
            <TouchableOpacity
              activeOpacity={0.5}
              onPress={() => {
                navigate("SettingStack")
              }}
            >
              <AppIcon
                icon={{
                  name: "fh/menu",
                  color: "black",
                  size: 30,
                }}
              />
            </TouchableOpacity>
          ) : (
            <View style={ProfileStyle.emptyContainer}></View>
          )}
        </View>
      </View>
      {isCurrentUser ? (
        <View style={{ flex: 1 }}>
          <TouchableOpacity
            activeOpacity={1}
            onPress={() => {
              navigate("PassportScreen")
            }}
            style={ProfileStyle.imageWrapper}
          >
            {UserCountries && <MyPassportMap data={UserCountries} numbering="1" />}
          </TouchableOpacity>
          {nameEditing && (
            <View style={ProfileStyle.editingNameContainer}>
              <Input
                value={fullName}
                onChangeText={(txt) => {
                    if (txt.length === 1 && txt === ' '){

                    }else {
                        setFullName(txt)
                        dispatch(setRealName(txt))
                    }
                }}
                style={ProfileStyle.nameHeaderInput}
                containerStyle={ProfileStyle.nameTextAreaEditable}
                returnKeyType="done"
                keyboardType="default"
                onSubmitEditing={() => {
                  Keyboard.dismiss()
                }}
                placeholder={translation("PROFILE.ADD_YOUR_NAME")}
              />
            </View>
          )}
        </View>
      ) : (
        <View style={ProfileStyle.imageWrapper}>
          <MyPassportMap data={otherUserCountries} numbering="1" />
        </View>
      )}

      <ProfileBanner
        user_id={user_id}
        isEditing={nameEditing}
        onEditPress={() => {
          setAbout(currentUser.bio || "")
          setFullName(currentUser.real_name || "")
          setNameEditing(true)
        }}
        destinationVisited={isCurrentUser ? UserCountries : otherUserCountries}
      />
      <View style={[ProfileStyle.headerView, isCurrentUser && { marginTop: 8 }]}>
        <View style={ProfileStyle.bioContainer}>
          {isEditing ? (
            <Input
              multiline
              value={about}
              onChangeText={(txt) => {
                  if(txt.length === 1 && txt === ' '){

                  }else{
                      setAbout(txt)
                      dispatch(updateBio(txt))
                  }
              }}
              style={ProfileStyle.headerInput}
              editable={isEditing}
              containerStyle={ProfileStyle.textAreaEditable}
              returnKeyType="default"
              keyboardType="default"
              placeholder={translation("PROFILE.ADD_YOUR_BIO")}
            />
          ) : (
            <Hyperlink linkDefault={true} linkStyle={styles.linkStyle}>
              <Label15 style={ProfileStyle.profileBannerText}>
                {isCurrentUser ? currentUser.bio : searchedUser.bio}
              </Label15>
            </Hyperlink>
          )}
        </View>
        <View style={ProfileStyle.profileBannerMainContainer}>
          <View style={ProfileStyle.leftContainer}>
            <Heading4 style={ProfileStyle.albumsMainTitle}>
              {isCurrentUser ? translation("PROFILE.MY_ALBUMS") : translation("PROFILE.ALBUMS")}
            </Heading4>
          </View>

          <View style={ProfileStyle.rightContainer}>
            {isCurrentUser && (
              <>
                {isEditing || nameEditing ? (
                  <AppButton
                    onPress={() => {
                      onSavePress(about, fullName)
                    }}
                    btnStyle={ProfileStyle.profilebannerSaveBtn}
                    btnTitle={translation("GENERAL.SAVE")}
                    textStyle={ProfileStyle.saveBtnTxt}
                  />
                ) : (
                  <AppButton
                    onPress={() => {
                      setAbout(currentUser.bio || "")
                      setFullName(currentUser.real_name || "")
                      onEditPress()
                    }}
                    btnStyle={ProfileStyle.profilebannerEditBtn}
                    btnTitle={translation("GENERAL.EDIT")}
                    textStyle={ProfileStyle.editBtnTxt}
                  />
                )}
              </>
            )}
          </View>
        </View>
      </View>
    </>
  )
}

const styles = StyleSheet.create({
  linkStyle: { color: Theme.ui.linkColor },
  addButton: { textAlign: "center", marginLeft: 12 },
})
