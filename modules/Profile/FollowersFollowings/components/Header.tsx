import React, { FC } from "react"
import { View, TouchableOpacity } from "react-native"
import { FollowersFollowingsStyles as styles } from "@styles/FollowersFollowingsStyles"
import { Label18Bold } from "@components/Text"
import NavigationService from "@navigation/NavigationService"
import { CachedImage } from "@components"

interface HeaderProps {
  name: string
}

const Header: FC<HeaderProps> = ({ name = "" }) => {
  return (
    <View style={styles.headerContainer}>
      <View style={styles.navBar}>
        <View style={styles.leftContainer}>
          <TouchableOpacity style={styles.backButton} onPress={() => NavigationService.goBack()}>
            <CachedImage source={require("@assets/images/back.png")} style={styles.backIcon} />
          </TouchableOpacity>
        </View>
        <Label18Bold style={styles.headerTitle}>{name}</Label18Bold>
        <View style={styles.rightContainer}></View>
      </View>
    </View>
  )
}

export default Header
