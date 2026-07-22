import React, { FC } from "react"
import { View, TouchableOpacity, StyleSheet } from "react-native"
import { Label18Bold } from "@components/Text"
import NavigationService from "@navigation/NavigationService"
import { CachedImage } from "@components"
import Theme from "@styles/Theme"
interface HeaderProps {
  title: string
  noBackButton?: boolean
  showFilterIcon?: boolean
  onPressFilterIcon?: () => void
}

const Header: FC<HeaderProps> = ({
  title = "",
  noBackButton = false,
  showFilterIcon = false,
  onPressFilterIcon,
}) => {
  return (
    <View style={styles.headerContainer}>
      <View style={styles.navBar}>
        <View style={styles.leftContainer}>
          {noBackButton == false && (
            <TouchableOpacity style={styles.backButton} onPress={() => NavigationService.goBack()}>
              <CachedImage
                source={require("@assets/images/back_primary.png")}
                style={styles.backIcon}
              />
            </TouchableOpacity>
          )}
        </View>
        <Label18Bold style={styles.headerTitle}>{title}</Label18Bold>
        <View style={styles.rightContainer}>
          {showFilterIcon == true && (
            <TouchableOpacity style={styles.backButton} onPress={onPressFilterIcon}>
              <CachedImage
                source={require("@assets/images/coolicon.png")}
                style={styles.coolIcon}
              />
            </TouchableOpacity>
          )}
        </View>
      </View>
    </View>
  )
}
const styles = StyleSheet.create({
  headerContainer: {
    width: "100%",
    height: 42,
    backgroundColor: Theme.custom.black,
  },
  navBar: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    zIndex: 0,
  },
  leftContainer: {
    flex: 1,
    flexDirection: "row",
    justifyContent: "flex-start",
  },

  rightContainer: {
    flex: 1,
    flexDirection: "column",
    alignItems: "flex-end",
  },
  backButton: {
    justifyContent: "center",
    alignItems: "center",
    marginTop: 6,
    paddingHorizontal: 18,
    paddingVertical: 5,
  },
  backIcon: {
    width: 11.4,
    height: 19.5,
  },
  headerTitle: {
    color: Theme.custom.white,
    marginTop: 12,
  },
  coolIcon: { width: 23.33, height: 22.17 },
})

export default Header
