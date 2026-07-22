import { ProfileHeader } from "./Components/ProfileHeader"

import { SafeAreaa, AlbumCard, Loader } from "@components"
import { useFocusEffect } from "@react-navigation/core"
import { refreshAlbum, updateAlbum, getUserAlbums } from "@redux/albums/AlbumsActions"
import { updateBioAndTitlesStart, deleteAlbumStart, searchUser } from "@redux/user/UserActions"
import Theme from "@styles/Theme"
import { ProfileStyle } from "@styles/profile"
import React, { useCallback, useEffect, useState } from "react"
import { FlatList, View, Alert, Text, VirtualizedList } from "react-native"
import OverlaySpinner from "react-native-loading-spinner-overlay"
import { useSelector, useDispatch } from "react-redux"
import { UserSelector } from "@redux/user/UserSelector"
import { useScrollToTop } from "@react-navigation/native"
import { getCountries, getUserCountries, getContinets } from "@redux/passport/PassportAction"
import { albumSelectors } from "@redux/albums/AlbumsSelectors"
import { PassportSelector } from "@redux/passport/PassportSelector"
import { useLanguageHelper } from "@helpers/LanguageHelper"
import { useAmplitude } from "@hooks/useAmplitude"

export const ProfileScreen = ({ navigation: { navigate } }) => {
  const { userAlbums = {} } = useSelector((state) => state?.albums || {})
  const [isEditing, setIsEditing] = useState(false)
  const [nameEditing, setNameEditing] = useState(false)
  const { data = [], progress = false } = userAlbums
  const dispatch = useDispatch()
  const [searchText, setSearchText] = useState("")
  const currentUser = useSelector(UserSelector.currentUser)
  const currentUserProfileLoaded = useSelector(UserSelector.currentUserProfileLoaded)
  const ref = React.useRef(null)
  const searchLoading = useSelector(UserSelector.searchLoading)
  const loading = useSelector(UserSelector.loading)
  const UserCountries = useSelector(PassportSelector.UserCountries)
  const albumsRefreshing = useSelector(albumSelectors.albumsRefreshing)
  const [enableSave, setEnableSave] = useState(false)
  const { translation } = useLanguageHelper()
  const [ampInstance] = useAmplitude()

  useFocusEffect(
    React.useCallback(() => {
      dispatch(getCountries())
    }, []),
  )

  useFocusEffect(
    useCallback(() => {
      setSearchText("")
      setEnableSave(false)
      setTimeout(() => setEnableSave(true), 0.1)
      dispatch(refreshAlbum())
    }, []),
  )
  useEffect(() => {
    if (loading == false) {
      setIsEditing(false)
    }
  }, [loading])

  const onDeleteAlbum = (item) => {
    const { album_id, album_name } = item
    Alert.alert(translation("GENERAL.AREYOUSURE"), ``, [
      {
        text: translation("GENERAL.CANCEL"),
        onPress: () => console.log("Cancel Pressed"),
        style: "cancel",
      },
      {
        text: translation("GENERAL.DELETE"),
        onPress: () => {
          dispatch(deleteAlbumStart({ tripId: album_id }))

          ampInstance.logEvent("ALBUM_DELETED", {
            user_id: currentUser.user_id,
            username: currentUser.username,
            event_trigger_from: "Profile screen",
            data: {
              album_id,
              album_name,
            },
          })
        },
        style: "destructive",
      },
    ])
  }

  const renderItem = ({ item, index }) => {
    return (
      <View style={ProfileStyle.profileScreenView}>
        <AlbumCard
          onDeleteAlbum={() => {
            onDeleteAlbum(item)
          }}
          isEditing={isEditing}
          onCardPress={() => {
            console.log("clicked album is ", item)
            if (!isEditing && item.posts.length > 0) {
              const { album_id: albumId } = item
              navigate("ContentViewScreen", {
                albumId,
                profileData: currentUser,
                isOtherUser: false,
                user_id: currentUser.user_id,
                spotData: currentUser,
              })
            }
          }}
          onNameChange={(name) => {
            const updatedItem = item
            updatedItem.album_name = name
            dispatch(updateAlbum(updatedItem))
          }}
          {...item}
        />
      </View>
    )
  }
  useScrollToTop(ref)
  const onRefresh = () => {
    dispatch(refreshAlbum())
    //dispatch(getUserCountries())
  }
  return (
    <SafeAreaa edges={["top"]} style={ProfileStyle.safearea}>
      <View style={{ flex: 1 }}>
        <FlatList
          windowSize={1}
          initialNumToRender={2}
          numColumns={2}
          showsVerticalScrollIndicator={false}
          keyExtractor={(item, index) => `${item}-${index}`}
          data={data}
          ref={ref}
          contentContainerStyle={{ paddingBottom: 20 }}
          columnWrapperStyle={ProfileStyle.columnWrapperStyle}
          keyboardShouldPersistTaps="handled"
          removeClippedSubviews={false}
          refreshing={albumsRefreshing}
          onRefresh={onRefresh}
          extraData={UserCountries.length}
          ListHeaderComponent={
            currentUserProfileLoaded && UserCountries && enableSave ? (
              <ProfileHeader
                isEditing={isEditing}
                onEditPress={() => {
                  setIsEditing(true)
                  setNameEditing(true)
                }}
                onSavePress={(bio, real_name) => {
                  setIsEditing(false)
                  setNameEditing(false)
                  const requestObject = {
                    bio: bio,
                    albums: data,
                    real_name: real_name,
                  }
                  dispatch(updateBioAndTitlesStart(requestObject))
                }}
                user_id={currentUser.user_id}
                navigate={navigate}
                searchText={searchText}
                onChangeText={(text) => setSearchText(text)}
                searchUser={(text) => {
                  if (text !== "") {
                    dispatch(searchUser(text))
                  }
                }}
                setIsEditing={(value) => setIsEditing(value)}
                setNameEditing={(value) => setNameEditing(value)}
                nameEditing={nameEditing}
              />
            ) : (
              <>
                {!enableSave && (
                  <View style={{ height: 300, width: "100%" }}>
                    <Loader
                      style={{
                        height: 80,
                        flex: 0.5,
                        zIndex: 11,
                        position: "absolute",
                        top: "40%",
                        left: "50%",
                      }}
                      color="green"
                    />
                  </View>
                )}
              </>
            )
          }
          renderItem={renderItem}
        />
      </View>

      <OverlaySpinner color={Theme.ui.appSecondaryColor} visible={loading || searchLoading} />
    </SafeAreaa>
  )
}
