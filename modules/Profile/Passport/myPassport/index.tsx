import React from "react"
import { View, Text, Image, TouchableOpacity, Share } from "react-native"
import { SafeAreaa } from "@components/SafeArea"
import { PassportStyles as styles } from "@styles/PassportStyles"
import Header from "../components/Header"
import { MyPassportStyles, MyPassportStyles as passportStyles } from "@styles/MyPassportStyles"
import MyPassportMap from "../components/MyPassportMap"
import { AppStatuBar } from "@components/AppStatusBar"
import { useSelector } from "react-redux"
import { PassportSelector } from "@redux/passport/PassportSelector"
import { UserSelector } from "@redux/user/UserSelector"
import ContinentList from "./components/ContinentList"
import ViewShot from "react-native-view-shot"
import { useLanguageHelper } from "@helpers/LanguageHelper"
const MyPassport = ({ navigation: { navigate } }) => {
  const UserCountries = useSelector(PassportSelector.UserCountries)
  const continents = useSelector(PassportSelector.continents)
  const currentUser = useSelector(UserSelector.currentUser)
  const { username, thumbnail } = currentUser && currentUser
  const ref = React.useRef()
  const { translation } = useLanguageHelper()
  const language = useSelector(UserSelector.userLanguage)

  const takeScreenShot = async () => {
    const res = await ref.current.capture()
    if (res) {
      try {
        let response = await Share.share({
          title: "Sharing Post",
          url: res,
        })
      } catch (err) {
        console.log("something went Wrong", err)
      }
    }
  }

  let numberOfCountries =
    UserCountries && UserCountries[0] ? UserCountries[0].passport_countries.length : 0
  return (
    <SafeAreaa edges={["top"]} style={styles.safeArea}>
      <View style={passportStyles.container}>
        <AppStatuBar />
        <Header />
        <View style={styles.horizentalLine} />
        <ViewShot ref={ref} style={{ flex: 1 }}>
          <View style={MyPassportStyles.mapView}>
            {UserCountries && <MyPassportMap data={UserCountries} numbering="2" />}
          </View>
          <View style={styles.horizentalLine2} />
          <View style={MyPassportStyles.DetailViewContainer}>
            <View style={MyPassportStyles.HeadingView}>
              <Text style={MyPassportStyles.Heading}>{translation("PASSPORT.TRAVELER")}</Text>
            </View>
            <View style={MyPassportStyles.Row1}>
              <Image
                source={{ uri: thumbnail }}
                style={MyPassportStyles.profileImage}
                resizeMethod="resize"
                resizeMode="cover"
              />
              <Text style={MyPassportStyles.UserName}>{username}</Text>
              <View style={MyPassportStyles.CenterView}>
                <Text style={MyPassportStyles.VisitDetails}>{numberOfCountries}</Text>
                <Text style={MyPassportStyles.VisitDetails1}>
                  {translation("PASSPORT.DESTINATIONS")}
                </Text>
                <Text style={MyPassportStyles.VisitDetails2}>
                  {translation("PASSPORT.VISITED")}
                </Text>
              </View>
            </View>
            {/* maps */}
            <View style={{ flexWrap: "wrap" }}>
              <ContinentList continents={continents} UserCountries={UserCountries} />
            </View>
          </View>
          <TouchableOpacity style={MyPassportStyles.shareImageView} onPress={takeScreenShot}>
            <Image
              source={
                language == "es"
                  ? require("@assets/share_passport_ES.png")
                  : require("@assets/share_passport_EN.png")
              }
              style={MyPassportStyles.shareImage}
              resizeMethod="resize"
              resizeMode="contain"
            />
          </TouchableOpacity>
        </ViewShot>
      </View>
    </SafeAreaa>
  )
}

export default MyPassport
