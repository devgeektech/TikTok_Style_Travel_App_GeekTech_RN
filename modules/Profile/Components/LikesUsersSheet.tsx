import React, { FC, forwardRef, useEffect, useMemo, useCallback } from "react"
import RBSheet from "react-native-raw-bottom-sheet"
import { List } from "@components"
import { Label16Bold, Label15 } from "@components/Text"
import { View, TouchableOpacity } from "react-native"
import { ContentStyles } from "@styles/Content"
import { AppIcon, CachedImage } from "@components"
import { usePostLikers } from "@hooks/usePostLikers"
import { AppLoader } from "@components/AppLoader"
import Theme from "@styles/Theme"
import { searchUser } from "@redux/user/UserActions"
import { useDispatch } from "react-redux"
interface LikesUsersProps {
  likesCount: Number
  postId: Number
  setPaused: (value: boolean) => void
}

const LikesUsersSheet: FC<LikesUsersProps> = forwardRef(
  ({ likesCount, postId, setPaused }, ref) => {
    const { likers, loading, getPostLikers } = usePostLikers()
    const dispatch = useDispatch()

    useEffect(() => {
      if (postId) getPostLikers(postId)
    }, [])

    const renderItem = ({ item }) => {
      const { username, thumbnail } = item
      return (
        <View style={ContentStyles.likersListItem}>
          <TouchableOpacity
            activeOpacity={1}
            onPress={() => {
              dispatch(searchUser(username))
              setPaused(true)
              ref?.current.close()
            }}
            style={ContentStyles.userImageContainer}
          >
            <CachedImage source={{ uri: thumbnail }} style={ContentStyles.userImage} />
            <Label15 style={ContentStyles.userName} numberOfLines={1}>
              {username}
            </Label15>
          </TouchableOpacity>
        </View>
      )
    }
    return (
      <RBSheet
        ref={ref}
        closeOnPressMask={true}
        height={424}
        customStyles={{
          wrapper: ContentStyles.wrapper,
          container: ContentStyles.sheet,
        }}
      >
        <View style={ContentStyles.likesSheetNav}>
          <View style={ContentStyles.leftContainer} />
          <View style={ContentStyles.centerContainer}>
            <Label16Bold style={ContentStyles.likesSheetTitle}>{`${likesCount} Likes`}</Label16Bold>
          </View>
          <View style={ContentStyles.rightContainer}>
            <AppIcon
              onPress={() => {
                setPaused(false)
                ref?.current.close()
              }}
              icon={{
                name: "ii/close",
                color: "white",
                size: 27,
              }}
            />
          </View>
        </View>
        <View style={ContentStyles.listContainer}>
          <List
            showsVerticalScrollIndicator={false}
            keyExtractor={(item, index) => `${item.user_id}${index}`}
            data={likers}
            contentContainerStyle={ContentStyles.likersListContentStyle}
            renderItem={renderItem}
          />
          {loading && (
            <AppLoader
              size={"large"}
              color={Theme.ui.appSecondaryColor}
              style={ContentStyles.loaderOverlay}
            />
          )}
        </View>
      </RBSheet>
    )
  },
)

export default LikesUsersSheet
