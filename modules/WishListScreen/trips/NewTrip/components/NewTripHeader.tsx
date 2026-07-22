import React, { FC } from "react"
import { View, TouchableOpacity } from "react-native"
import { Label30Bold } from "@components/Text"
import NavigationService from "@navigation/NavigationService"
import { CachedImage } from "@components"
import { TripsStyles as styles } from "@styles/TripsStyles"
interface HeaderProps {
  title: string
}

const NewTripHeader: FC<HeaderProps> = ({ title = "" }) => {
  return (
    <View style={styles.headerContainer}>
      <View style={styles.navBar}>
        <View style={styles.leftContainer}>
          <TouchableOpacity style={styles.backButton} onPress={() => NavigationService.goBack()}>
            <CachedImage
              source={require("@assets/images/back_primary.png")}
              style={styles.backIcon}
            />
          </TouchableOpacity>
        </View>
        <Label30Bold style={styles.headerTitle}>{title}</Label30Bold>
        <View style={styles.rightContainer}></View>
      </View>
    </View>
  )
}

export default NewTripHeader
