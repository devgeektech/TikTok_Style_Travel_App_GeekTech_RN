import React, { FC } from "react"
import { DiscoverStyles as styles } from "@styles/DiscoverStyles"
import { Label14, Label16Bold } from "@components/Text"
import { CachedBackgroundImage, CachedImage, List } from "@components"
import { View, TouchableOpacity } from "react-native"
import { useDispatch, useSelector } from "react-redux"
import { followUnFollowUser } from "@redux/user/UserActions"
import { followedByMe } from "@helpers/common"
import { communitySelectors } from "@redux/community/CommunitiesSelector"
import { UserSelector } from "@redux/user/UserSelector"
import { getCommunityUserReel } from "@redux/user/UserActions"
import OverlaySpinner from "react-native-loading-spinner-overlay"
import Theme from "@styles/Theme"
import NavigationService from "@navigation/NavigationService"
import { useLanguageHelper } from "@helpers/LanguageHelper"
import { useAmplitude } from "@hooks/useAmplitude"
interface MyCommunityProps {}

const addIcon = require("@assets/images/addIcon.png")

const MyCommunity: FC<MyCommunityProps> = () => {
  const dispatch = useDispatch()
  const communityList = useSelector(communitySelectors.communityList)
  const searchedUser = useSelector(UserSelector.searchedUser)
  const myFollowings = useSelector(UserSelector.currentUserFollowings)
  const searchLoading = useSelector(UserSelector.searchLoading)
  const { translation } = useLanguageHelper()
  const [ampInstance] = useAmplitude()

  const follow = (user_id) => {
    if (user_id) {
      dispatch(followUnFollowUser({ following: user_id, searched_user_id: searchedUser.user_id }))
    }
  }

  const CommunityItem = ({ item, index }) => {
    const { username, thumbnail, user_id } = item
    return (
      <TouchableOpacity
        onPress={() => {
          dispatch(getCommunityUserReel({ user_name: username }))
          ampInstance.logEvent("MY_COMMUNITY_WATCHED", {
            user_id: user_id,
            username: username,
            event_trigger_from: "Discover screen's community reel",
          })
        }}
        style={styles.communityItem}
      >
        <CachedBackgroundImage
          style={styles.communityImage}
          imageStyle={[
            styles.communityImageStyle,
            followedByMe(myFollowings, user_id) && styles.borderStyle,
          ]}
          source={{ uri: thumbnail }}
        >
          {!followedByMe(myFollowings, user_id) && (
            <TouchableOpacity
              style={styles.addButton}
              onPress={() => {
                follow(user_id)
              }}
            >
              <CachedImage source={addIcon} style={styles.addIcon} />
            </TouchableOpacity>
          )}
        </CachedBackgroundImage>
        <Label14 style={styles.communityName} numberOfLines={1}>
          {username}
        </Label14>
      </TouchableOpacity>
    )
  }
  return (
    <View style={styles.communityContainer}>
      <Label16Bold style={styles.communityTitle} numberOfLines={1}>
        {translation("HOME.MYCOMMUNITY")}
      </Label16Bold>
      <List
        initialNumToRender={5}
        horizontal={true}
        showsHorizontalScrollIndicator={false}
        keyExtractor={(item, index) => `${item.user_id}${index}`}
        data={communityList}
        contentContainerStyle={styles.flatListContainer}
        renderItem={CommunityItem}
      />

      <OverlaySpinner color={Theme.ui.appSecondaryColor} visible={searchLoading} />
    </View>
  )
}

export default MyCommunity
