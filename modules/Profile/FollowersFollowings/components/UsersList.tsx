import React, { FC, useState, useEffect, memo } from "react"
import { View, TouchableOpacity } from "react-native"
import { List, CachedImage } from "@components"
import { FollowersFollowingsStyles as styles } from "@styles/FollowersFollowingsStyles"
import SearchInput from "./SearchInput"
import { Label18 } from "@components/Text"
import UnFollowButton from "./UnFollowButton"
import { useDispatch, useSelector } from "react-redux"
import { followUnFollowUser } from "@redux/user/UserActions"
import FollowButton from "./FollowButton"
import { UserSelector } from "@redux/user/UserSelector"
import { searchUser } from "@redux/user/UserActions"
import { useLanguageHelper } from "@helpers/LanguageHelper"

interface UsersProps {
  data: Array<any>
}

const UsersList: FC<UsersProps> = ({ data = [] }: UsersProps) => {
  const [searchText, setSearchText] = useState("")
  const [users, setUsers] = useState([])
  const currentUser = useSelector(UserSelector.currentUser)
  const searchedUser = useSelector(UserSelector.searchedUser)
  const myFollowings = useSelector(UserSelector.currentUserFollowings)
  const dispatch = useDispatch()
  const { translation } = useLanguageHelper()

  useEffect(() => {
    let filteredData =
      searchText.length === 0
        ? data
        : data.filter((item) => item.username.toLowerCase().includes(searchText.toLowerCase()))

    setUsers(filteredData)
  }, [data, searchText])

  const isFollowedByMe = (id: Number) => {
    return myFollowings.filter((user) => user.user_id === id).length > 0
  }

  const followUnFollow = (id: Number) => {
    if (id) {
      dispatch(followUnFollowUser({ following: id, searched_user_id: searchedUser.user_id }))
    }
  }

  const renderItem = ({ item }) => {
    const { username, thumbnail, user_id } = item
    return (
      <View style={styles.listIem}>
        <TouchableOpacity
          activeOpacity={1}
          onPress={() => {
            dispatch(searchUser(username))
          }}
          style={styles.userImageContainer}
        >
          <CachedImage
            source={{ uri: thumbnail }}
            style={[styles.userImage, isFollowedByMe(user_id) == true && styles.profileBorder]}
          />
          <Label18 style={styles.userName} numberOfLines={1}>
            {username}
          </Label18>
        </TouchableOpacity>
        {user_id !== currentUser.user_id && (
          <View>
            {isFollowedByMe(user_id) == true ? (
              <UnFollowButton
                onPress={() => {
                  followUnFollow(user_id)
                }}
                title={translation("GENERAL.UNFOLLOW")}
              />
            ) : (
              <FollowButton
                onPress={() => {
                  followUnFollow(user_id)
                }}
                title={translation("GENERAL.FOLLOW")}
              />
            )}
          </View>
        )}
      </View>
    )
  }
  return (
    <View style={styles.body}>
      <SearchInput
        text={searchText}
        onChangeText={(text) => setSearchText(text)}
        returnKeyType={"done"}
        showCloseIcon={true}
        onPressCloseIcon={() => {
          setSearchText("")
        }}
      />
      <List
        showsVerticalScrollIndicator={false}
        keyExtractor={(item, index) => `${item.user_id}${index}`}
        data={users}
        contentContainerStyle={styles.contentContainerStyle}
        renderItem={renderItem}
      />
    </View>
  )
}

export default memo(UsersList)
