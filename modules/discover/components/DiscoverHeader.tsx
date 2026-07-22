import React, { FC, useEffect, useRef, useState, forwardRef, useImperativeHandle } from "react"
import { appLogo } from "@helpers/common"
import { Input, CachedImage } from "@components"
import { DiscoverStyles as styles } from "@styles/DiscoverStyles"
import { View, TouchableOpacity, Keyboard } from "react-native"
import Theme from "@styles/Theme"
import NavigationService from "@navigation/NavigationService"
import NotificationRedDot from "./NotificationRedDot"
import { useLanguageHelper } from "@helpers/LanguageHelper"
interface DiscoverHeaderProps {
  searchUser: (text: string) => void
  onChangeText: (text: string) => void
  showingSearchUi: boolean
  searchText: string
  setSearchText: (text: string) => void
}

const DiscoverHeader = forwardRef(
  (
    { searchText, setSearchText, searchUser, onChangeText, showingSearchUi }: DiscoverHeaderProps,
    ref,
  ) => {
    const [currentValue, setCurrentValue] = useState(`${searchText}`)
    const onPressNotification = () => {
      NavigationService.navigate("Notifications", {})
    }

    useImperativeHandle(ref, () => ({
      resetChildField() {
        setCurrentValue("")
      },
    }))

    const { translation } = useLanguageHelper()

    return (
      <View style={styles.headerContainer}>
        <View style={styles.navBar}>
          <View style={styles.leftContainer} />
          <CachedImage source={appLogo} style={styles.appLogo} resizeMethod={"scale"} />
          <View style={styles.rightContainer}>
            <TouchableOpacity activeOpacity={0.8} onPress={onPressNotification}>
              <CachedImage source={require("@assets/roundedHeart.png")} style={styles.heartLogo} />
              <NotificationRedDot />
            </TouchableOpacity>
          </View>
        </View>
        <View style={styles.searchContainer}>
          <Input
            value={currentValue}
            onChangeText={(text) => {
              if (text.length === 1 && text === " ") {
              } else {
                setCurrentValue(text)
                //Disabled for permance issues dont put again
                // setSearchText(text)
                // onChangeText(text)
              }
            }}
            placeholder={translation("HOME.SEARCHBAR")}
            iconName={"search"}
            returnKeyType={"search"}
            placeholderTextColor={Theme.ui.grey6}
            containerStyle={styles.inputContainerStyle}
            onSubmitEditing={() => searchUser(currentValue)}
            autoFocus={showingSearchUi}
            showCloseIcon={true}
            onPressCloseIcon={() => {
              setCurrentValue("")
              setSearchText("")
              onChangeText("")
              Keyboard.dismiss()
            }}
          />
        </View>
      </View>
    )
  },
)

export default DiscoverHeader
