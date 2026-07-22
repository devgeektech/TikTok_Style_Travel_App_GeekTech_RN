import React from "react"
import { CachedImage } from "@components"
import NavigationService from "@navigation/NavigationService"
import { PassportStyles as styles } from "@styles/PassportStyles"
import { TouchableOpacity, View } from "react-native"

const Header = ({ listView = false, setListView = (any) => {} }) => {
  return (
    <View style={styles.headerContainer}>
      <View style={styles.navBar}>
        <View style={{ flex: 1 }}>
          <TouchableOpacity
            activeOpacity={0.7}
            onPress={
              listView
                ? () => {
                    setListView(false)
                  }
                : () => NavigationService.goBack()
            }
            style={styles.backArrowView}
          >
            <CachedImage
              source={require("@assets/images/back_primary.png")}
              style={styles.backArrow}
              resizeMethod={"scale"}
            />
          </TouchableOpacity>
        </View>
        <View style={{ flex: 1 }}>
          <CachedImage
            source={require("@assets/passport-header-logo.png")}
            style={styles.appLogo}
            resizeMethod={"scale"}
          />
        </View>
        <View style={styles.rightContainer}></View>
      </View>
    </View>
  )
}

export default Header
