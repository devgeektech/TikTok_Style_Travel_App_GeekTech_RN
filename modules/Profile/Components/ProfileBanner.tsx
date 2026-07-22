import { AppImage, AppIcon, Label16 } from "@components"
import { uploadProfileImage } from "@helpers/s3_upload"
import {
  uploadProfileImageProgress,
  followUnFollowUser,
  setProfileImageProgress,
} from "@redux/user/UserActions"
import Theme from "@styles/Theme"
import { ProfileStyle } from "@styles/profile"
import React, { useState, useEffect } from "react"
import { View } from "react-native"
import ImagePicker from "react-native-image-crop-picker"
import OverlaySpinner from "react-native-loading-spinner-overlay"
import { useDispatch, useSelector } from "react-redux"
import { isFollowing } from "@helpers/common"
import { Label12Bold, Label17Bold, Label19 } from "@components/Text"
import NavigationService from "@navigation/NavigationService"
import { UserSelector } from "@redux/user/UserSelector"
import { TouchableOpacity } from "react-native-gesture-handler"
import { useLanguageHelper } from "@helpers/LanguageHelper"

export const ProfileBanner = ({ user_id, isEditing, onEditPress, destinationVisited }) => {
  const dispatch = useDispatch()
  const [followedByMe, setFollowedByMe] = useState(false)
  const currentUser = useSelector(UserSelector.currentUser)
  const isCurrentUser = user_id === currentUser?.user_id

  const user = useSelector((state) => state?.user)
  const searchedUser = useSelector(UserSelector.searchedUser)
  const searchedUserFollowers = useSelector(UserSelector.searchedUserFollowers)
  const searchedUserFollowings = useSelector(UserSelector.searchedUserFollowings)
  const searchedUserPlaces = useSelector(UserSelector.searchedUserPlaces)
  const loading = useSelector(UserSelector.loading)
  const albums = currentUser.albums || []
  const followers = useSelector(UserSelector.currentUserFollowers)
  const following = useSelector(UserSelector.currentUserFollowings)
  const { translation } = useLanguageHelper()

  useEffect(() => {
    if (searchedUserFollowers.length > 0)
      setFollowedByMe(isFollowing(currentUser?.user_id, searchedUserFollowers))
  }, [searchedUserFollowers])

  const getFollowersFollowings = () => {
    let userFollowers = 0
    let userFollowings = 0
    if (isCurrentUser) {
      userFollowers = followers?.length || 0
      userFollowings = following?.length || 0
    } else {
      userFollowers = searchedUserFollowers.length || 0
      userFollowings = searchedUserFollowings.length || 0
    }
    return { userFollowers, userFollowings }
  }

  const selectAndUploadImage = () => {
    ImagePicker.openPicker({
      width: 400,
      height: 400,
      cropping: true,
      includeBase64: true,
      includeExif: true,
      cropperCircleOverlay: true,
      sortOrder: "none",
      compressImageMaxWidth: 600,
      compressImageMaxHeight: 600,
      compressImageQuality: 1,
      compressVideoPreset: "MediumQuality",
      cropperStatusBarColor: "white",
      cropperToolbarColor: "white",
      cropperActiveWidgetColor: "white",
      cropperToolbarWidgetColor: "#49D3BE",
    })
      .then((image) => {
        dispatch(setProfileImageProgress(true))
        const imageFile = {
          mime: image.mime,
          data: image.data,
          name: currentUser?.user_id,
        }
        uploadProfileImage(imageFile, currentUser?.user_id)
          .then(({ Location }) => {
            dispatch(uploadProfileImageProgress({ location: Location }))
          })
          .catch((e) => {
            dispatch(setProfileImageProgress(false))
            alert("something went wrong")
            console.log("image upload error ", e)
          })
      })
      .catch((e) => {
        console.log(e)
      })
  }
  const followUnFollow = () => {
    if (searchedUser.user_id) {
      dispatch(
        followUnFollowUser({
          following: searchedUser.user_id,
          searched_user_id: searchedUser.user_id,
        }),
      )
    }
  }
  const numberOfVisit =
    destinationVisited && destinationVisited[0]?.passport_countries
      ? destinationVisited[0]?.passport_countries?.length
      : 0
  return (
    <View style={ProfileStyle.profileBannerView}>
      {isCurrentUser && !isEditing && (
        <View style={ProfileStyle.txtUserName}>
          <TouchableOpacity
            onPress={() => {
              onEditPress()
            }}
          >
            {currentUser?.real_name?.length == 0 ? (
              <Label19 style={{ color: Theme.custom.black }}>
                {translation("PROFILE.ADD_YOUR_NAME")}
              </Label19>
            ) : (
              <Label17Bold style={{ color: Theme.custom.black }}>
                {currentUser.real_name}
              </Label17Bold>
            )}
          </TouchableOpacity>
        </View>
      )}

      {!isCurrentUser && (
        <Label19 style={ProfileStyle.txtUserName}>{searchedUser.real_name || ""}</Label19>
      )}

      <View style={ProfileStyle.profileBannerSubView}>
        <View style={{ flexDirection: "row", alignItems: "center", position: "relative" }}>
          <View style={[ProfileStyle.profileBannerImgContainer]}>
            <AppImage
              source={{ uri: isCurrentUser ? currentUser.thumbnail : searchedUser.thumbnail }}
              resizeMode={"contain"}
              style={[
                ProfileStyle.profileBannerImg,
                isCurrentUser || followedByMe ? ProfileStyle.currentProfileBorder : {},
              ]}
            />
            {!isCurrentUser && currentUser.user_id !== searchedUser.user_id && (
              <View
                style={[
                  ProfileStyle.bannnerPlusIcon,
                  followedByMe && { backgroundColor: Theme.brand.primary, bottom: -15 },
                ]}
              >
                <TouchableOpacity
                  activeOpacity={1}
                  onPress={() => {
                    followUnFollow()
                  }}
                >
                  <View style={{padding: 10}}>
                    <AppIcon
                      icon={{
                        name: followedByMe ? "ad/minus" : "ad/plus",
                        color: followedByMe ? Theme.ui.backgroundWhite : Theme.ui.inputBorderColor,
                        size: 16,
                      }}
                    />
                  </View>                  
                </TouchableOpacity>
              </View>
            )}
          </View>

          {isCurrentUser && (
            <AppIcon
              onPress={() => {
                selectAndUploadImage()
              }}
              icon={{
                name: "ad/edit",
                color: Theme.ui.backgroundWhite,
                size: 18,
                style: ProfileStyle.editIcon,
              }}
            />
          )}
        </View>

        <Label12Bold style={ProfileStyle.profileBannerh5}>
          <Label17Bold style={ProfileStyle.profileBannerh5}>{numberOfVisit}</Label17Bold>
          {`\n${translation("GENERAL.DESTINATION_VISITED")}`}
        </Label12Bold>
        <TouchableOpacity
          activeOpacity={1}
          onPress={() => {
            NavigationService.navigate("FollowersFollowingsScreen", {
              index: 0,
              userName: isCurrentUser == user_id ? currentUser.username : searchedUser.username,
              user_id: isCurrentUser == user_id ? currentUser?.user_id : user_id,
            })
          }}
        >
          <Label12Bold style={ProfileStyle.profileBannerh5}>
            <Label17Bold style={ProfileStyle.profileBannerh5}>
              {getFollowersFollowings().userFollowers}
            </Label17Bold>
            {`\n${translation("GENERAL.FOLLOWERS")}`}
          </Label12Bold>
        </TouchableOpacity>
        <TouchableOpacity
          activeOpacity={1}
          onPress={() => {
            NavigationService.navigate("FollowersFollowingsScreen", {
              index: 1,
              userName: isCurrentUser == user_id ? currentUser.username : searchedUser.username,
              user_id: isCurrentUser == user_id ? currentUser?.user_id : user_id,
            })
          }}
        >
          <Label12Bold style={ProfileStyle.followingTxt}>
            <Label17Bold style={ProfileStyle.followingTxt}>
              {getFollowersFollowings().userFollowings}
            </Label17Bold>
            {`\n${translation("GENERAL.FOLLOWING")}`}
          </Label12Bold>
        </TouchableOpacity>
      </View>
      <OverlaySpinner color={Theme.ui.appSecondaryColor} visible={loading} />
    </View>
  )
}
