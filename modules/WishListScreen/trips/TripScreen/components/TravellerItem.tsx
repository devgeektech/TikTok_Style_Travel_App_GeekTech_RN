import React, { FC } from "react"
import { View, TouchableOpacity } from "react-native"
import { Label14, Label18Bold } from "@components/Text"
import { CachedImage } from "@components"
import { TripsStyles as styles } from "@styles/TripsStyles"
import { UserSelector } from "@redux/user/UserSelector"
import { useSelector, useDispatch } from "react-redux"
import { followedByMe } from "@helpers/common"
import { searchUser } from "@redux/user/UserActions"

interface HeaderProps {
  item: any
}

const TravellerItem: FC<HeaderProps> = ({ item }) => {
  const myFollowings = useSelector(UserSelector.currentUserFollowings)
  const dispatch = useDispatch()
  return (
    <TouchableOpacity
      onPress={() => {
        dispatch(searchUser(item?.User?.username))
      }}
      activeOpacity={0.5}
      style={styles.travellerButton}
    >
      <View style={styles.addTraveller}>
        <CachedImage
          source={{ uri: item?.User?.thumbnail }}
          style={[
            styles.travellerImg,
            followedByMe(myFollowings, item?.User?.user_id) == true
              ? styles.travellerBorder
              : styles.creatorBorder,
          ]}
        />
      </View>
      <Label14 style={styles.addTravellerTitle} numberOfLines={2}>
        {item?.User?.username}
      </Label14>
    </TouchableOpacity>
  )
}

export default TravellerItem
