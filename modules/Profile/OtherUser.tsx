import { SafeAreaa, AlbumCard } from "@components"
import { ProfileHeader } from "@modules/Profile/Components/ProfileHeader"
import Theme from "@styles/Theme"
import { ProfileStyle } from "@styles/profile"
import React, { useState } from "react"
import { FlatList, View } from "react-native"
import OverlaySpinner from "react-native-loading-spinner-overlay"
import { UserSelector } from "@redux/user/UserSelector"
import { searchUser } from "@redux/user/UserActions"
import { useSelector, useDispatch } from "react-redux"
import { routesSelector } from "@redux/route/RoutesSelector"

const OtherUser = ({ route, navigation: { navigate, push } }) => {
  const { params = {} } = route
  const { user_id } = params
  const [isEditing, setIsEditing] = useState(false)
  const [searchText, setSearchText] = useState("")
  const searchLoading = useSelector(UserSelector.searchLoading)
  const searchedUserAlbums = useSelector(UserSelector.searchedUserAlbums)
  const bottomRouteName = useSelector(routesSelector.bottomRouteName)
  const dispatch = useDispatch()
  return (
    <SafeAreaa edges={["top"]} style={ProfileStyle.safearea}>
      <View style={{ flex: 1 }}>
        <FlatList
          keyboardShouldPersistTaps="handled"
          showsVerticalScrollIndicator={false}
          numColumns={2}
          keyExtractor={(item, index) => `${item}-${index}`}
          data={searchedUserAlbums}
          contentContainerStyle={{ paddingBottom: 20 }}
          columnWrapperStyle={ProfileStyle.columnWrapperStyle}
          ListHeaderComponent={
            <ProfileHeader
              isEditing={isEditing}
              onEditPress={() => {
                setIsEditing(!isEditing)
              }}
              navigate={navigate}
              searchText={searchText}
              onChangeText={(text) => setSearchText(text)}
              searchUser={(text) => {
                if (text !== "") {
                  dispatch(searchUser(text))
                }
              }}
              user_id={user_id}
            />
          }
          renderItem={({ item, index }) => {
            const { posts = [] } = item

            return (
              <View style={ProfileStyle.profileScreenView}>
                <AlbumCard
                  isEditing={isEditing}
                  onCardPress={() => {
                    console.log("clicked album is ", item)
                    if (bottomRouteName == "DiscoverStack") {
                      push("ContentViewScreen", {
                        posts,
                        user_id: user_id,
                        isOtherUser: true,
                        albumId: item.album_id,
                        spotData: params,
                      })
                    } else {
                      push("ContentViewScreen", {
                        posts,
                        user_id: user_id,
                        isOtherUser: true,
                        albumId: item.album_id,
                        spotData: item,
                      })
                    }
                  }}
                  {...item}
                />
              </View>
            )
          }}
        />
      </View>
      <OverlaySpinner color={Theme.ui.appSecondaryColor} visible={searchLoading} />
    </SafeAreaa>
  )
}

export default OtherUser
