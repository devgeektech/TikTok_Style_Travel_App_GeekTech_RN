import React, { FC } from "react"
import { CountriesStyles as styles } from "@styles/CountriesStyles"
import { Label20Bold } from "@components/Text"
import { View, FlatList } from "react-native"
import { TopTravelerItem } from "@components"
import { followUnFollowUser } from "@redux/user/UserActions"
import { useDispatch, useSelector } from "react-redux"
import { searchUser } from "@redux/user/UserActions"
import { followedByMe } from "@helpers/common"
import { UserSelector } from "@redux/user/UserSelector"
import { setTrendingNowContent } from "@redux/posts/PostActions"
import NavigationService from "@navigation/NavigationService"
interface TopTravelersProps {
  data: any
  from?: string
  country?: any
  region?: any
  province?: any
  city?: any
}

const TopTravelers: FC<TopTravelersProps> = ({ data, from, country, region, province, city }) => {
  const dispatch = useDispatch()
  const myFollowings = useSelector(UserSelector.currentUserFollowings)
  const searchedUser = useSelector(UserSelector.searchedUser)

  const follow = (user_id) => {
    if (user_id) {
      dispatch(followUnFollowUser({ following: user_id, searched_user_id: searchedUser.user_id }))
    }
  }
  return (
    <>
      {data && data != "" ? (
        <View style={styles.reelContainer}>
          <Label20Bold style={styles.containerHeading}>TOP TRAVELERS</Label20Bold>
          <FlatList
            horizontal={true}
            showsHorizontalScrollIndicator={false}
            keyExtractor={(_item, index) => `${index}`}
            data={data}
            contentContainerStyle={styles.flatListContainer}
            renderItem={({ item, index }) => (
              <TopTravelerItem
                item={item}
                searchUser={(name) => dispatch(searchUser(name))}
                followed={followedByMe(myFollowings, item?.User?.user_id)}
                follow={() => follow(item.User.user_id)}
                onItemPress={() => {
                  dispatch(setTrendingNowContent(data))
                  // console.log(item.posts)
                  // NavigationService.navigate("CommunityDetailScreen", {
                  //   communityItem: { posts: item.posts },
                  //   fromTrending: true,
                  //   initialParamIndex: index,
                  // })
                  NavigationService.navigate("ContentViewScreen", {
                    fromTrending: true,
                    // profileData: currentUser,
                    // user_id: currentUser.user_id,
                    posts: item.posts,
                    spotData: item,
                  })
                }}
              />
            )}
          />
        </View>
      ) : null}
    </>
  )
}

export default TopTravelers
