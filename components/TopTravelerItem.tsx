import React, { FC } from "react"
import { CountriesStyles as styles } from "@styles/CountriesStyles"
import { Label12Bold, Label12, Label10 } from "@components/Text"
import { View, TouchableOpacity } from "react-native"
import { PlayButton } from "@components/PlayButton"
import { CachedImage, CachedBackgroundImage } from "@components"
import { UserSelector } from "@redux/user/UserSelector"
import { useSelector } from "react-redux"
interface TopTravelerItemProps {
  item: any
  searchUser: (name: string) => void
  followed: boolean
  follow: () => void
  onItemPress: () => void
}

export const TopTravelerItem: FC<TopTravelerItemProps> = ({
  item,
  searchUser,
  followed,
  follow,
  onItemPress,
}) => {
  const currentUser = useSelector(UserSelector.currentUser)
  return (
    <View style={styles.topTravelerItem}>
      <TouchableOpacity activeOpacity={0.7} onPress={onItemPress}>
        <CachedBackgroundImage
          source={{ uri: item?.thumbnail_url || item?.posts[0]?.thumbnail_url }}
          style={styles.thumbnailImage}
        >
          <PlayButton onPress={onItemPress} style={{ zIndex: 5 }} />
        </CachedBackgroundImage>
      </TouchableOpacity>
      <View style={styles.userDetailContainer}>
        <View style={styles.userDetailView}>
          <TouchableOpacity onPress={() => searchUser(item?.User?.username)} activeOpacity={0.7}>
            <CachedImage
              source={{ uri: item?.User?.thumbnail }}
              style={[
                styles.userImage,
                followed == true || item?.User?.user_id == currentUser.user_id ? styles.border : {},
              ]}
            />
          </TouchableOpacity>
          <TouchableOpacity onPress={() => searchUser(item?.User?.username)} activeOpacity={0.7}>
            <View style={styles.userTextView}>
              <Label12Bold numberOfLines={1} style={styles.name}>
                {item?.User?.real_name}
              </Label12Bold>
              <Label12 numberOfLines={1} style={styles.name}>{`@${item?.User?.username}`}</Label12>
            </View>
          </TouchableOpacity>
        </View>
        {followed == false && item?.User?.user_id !== currentUser.user_id && (
          <TouchableOpacity onPress={follow} activeOpacity={0.5} style={styles.followButton}>
            <Label10>+ follow</Label10>
          </TouchableOpacity>
        )}
      </View>
    </View>
  )
}
