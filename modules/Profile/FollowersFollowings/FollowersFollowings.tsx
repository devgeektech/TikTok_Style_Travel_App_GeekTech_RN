import React, { useState, useRef } from "react"
import { SafeAreaa } from "@components"
import { View, Dimensions } from "react-native"
import { FollowersFollowingsStyles as styles } from "@styles/FollowersFollowingsStyles"
import { AppStatuBar } from "@components/AppStatusBar"
import Header from "./components/Header"
import { Label18 } from "@components/Text"
import { TabView, TabBar } from "react-native-tab-view"
import Theme from "@styles/Theme"
import { useSelector } from "react-redux"
import UsersList from "./components/UsersList"
import { UserSelector } from "@redux/user/UserSelector"
import OverlaySpinner from "react-native-loading-spinner-overlay"
import { useLanguageHelper } from "@helpers/LanguageHelper"
const FollowersFollowings = ({ route: { params } }) => {
  const [index, setIndex] = useState(params.index || 0)
  const tabsRef = useRef()
  const currentUser = useSelector(UserSelector.currentUser)
  const isCurrentUser = params.user_id === currentUser?.user_id
  const followers = useSelector(UserSelector.currentUserFollowers)
  const following = useSelector(UserSelector.currentUserFollowings)
  const searchedUser = useSelector(UserSelector.searchedUser)
  const searchLoading = useSelector(UserSelector.searchLoading)
  const searchedUserFollowers = useSelector(UserSelector.searchedUserFollowers)
  const searchedUserFollowings = useSelector(UserSelector.searchedUserFollowings)
  const { translation } = useLanguageHelper()

  const [routes] = useState([
    { key: "followers", title: translation("GENERAL.FOLLOWERS") },
    { key: "following", title: translation("GENERAL.FOLLOWING") },
  ])

  const renderLabel = ({ route, focused, color }) => {
    switch (route.key) {
      case "followers":
        return (
          <Label18 style={focused ? styles.activeTextStyle : styles.inActiveTextStyle}>
            {route.title}
            {`  ${isCurrentUser ? followers.length : searchedUserFollowers.length}`}
          </Label18>
        )
      case "following":
        return (
          <Label18 style={focused ? styles.activeTextStyle : styles.inActiveTextStyle}>
            {route.title}
            {`  ${isCurrentUser ? following.length : searchedUserFollowings.length}`}
          </Label18>
        )
      default:
        return null
    }
  }
  const renderScene = ({ route }) => {
    switch (route.key) {
      case "followers":
        return <UsersList data={isCurrentUser ? followers : searchedUserFollowers} />
      case "following":
        return <UsersList data={isCurrentUser ? following : searchedUserFollowings} />
      default:
        return null
    }
  }

  const renderTabBar = (props) => {
    return (
      <TabBar
        ref={tabsRef}
        {...props}
        indicatorStyle={{ backgroundColor: Theme.brand.primary }}
        style={styles.tabBarStyle}
        activeColor={Theme.custom.black}
        inactiveColor={Theme.custom.customGrey}
        tabStyle={styles.tabStyle}
        renderLabel={renderLabel}
        pressOpacity={1}
        pressColor={Theme.ui.transparentColor}
        lazy={false}
      />
    )
  }
  return (
    <SafeAreaa edges={["top"]} style={styles.safeArea}>
      <AppStatuBar />
      <Header name={isCurrentUser ? currentUser.username : searchedUser.username} />
      <View style={styles.layout}>
        <TabView
          navigationState={{ index, routes }}
          renderScene={renderScene}
          onIndexChange={setIndex}
          renderTabBar={renderTabBar}
          initialLayout={{ width: Dimensions.get("window").width }}
        />
      </View>
      <OverlaySpinner color={Theme.ui.appSecondaryColor} visible={searchLoading} />
    </SafeAreaa>
  )
}

export default FollowersFollowings
