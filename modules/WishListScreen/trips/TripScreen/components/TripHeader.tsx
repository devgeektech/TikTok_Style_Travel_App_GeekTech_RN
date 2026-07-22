import React, { FC } from "react"
import { View, TouchableOpacity } from "react-native"
import { Label30Bold, Label9Bold } from "@components/Text"
import NavigationService from "@navigation/NavigationService"
import { CachedImage } from "@components"
import { TripsStyles as styles } from "@styles/TripsStyles"
import { useNavigation, StackActions } from "@react-navigation/native"
interface HeaderProps {
  title: string
  backTitle?: string
}

const TripHeader: FC<HeaderProps> = ({ title = "", backTitle = "" }) => {
  const navigation = useNavigation()
  return (
    <View style={styles.headerContainer}>
      <View style={styles.navBar}>
        <View style={styles.leftContainer}>
          <TouchableOpacity
            style={styles.tripBackButton}
            onPress={() => navigation.navigate("WishListScreen")}
          >
            <CachedImage
              source={require("@assets/images/back_primary.png")}
              style={styles.backIcon}
            />
            <Label9Bold style={{ color: "white", marginLeft: 4 }}>{backTitle}</Label9Bold>
          </TouchableOpacity>
        </View>
        <Label30Bold style={styles.headerTitle}>{title}</Label30Bold>
        <View style={styles.rightContainer}>
          <TouchableOpacity
            style={{ marginRight: 13 }}
            onPress={() => {
              NavigationService.navigate("EditTripScreen", { update: true })
            }}
            activeOpacity={0.6}
          >
            <CachedImage
              source={require("@assets/images/pencil_circle.png")}
              style={{ width: 38, height: 38 }}
              tintColor={"white"}
            />
          </TouchableOpacity>
        </View>
      </View>
    </View>
  )
}

export default TripHeader
