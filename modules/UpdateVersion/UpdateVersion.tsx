import { Image, Linking, Platform, TouchableOpacity } from "react-native"
import React from "react"
import { SafeAreaa } from "@components/SafeArea"
import { UpdateVersionStyles as styles } from "@styles/UpdateVersionStyle"
import { Label16, Label22Bold } from "@components/Text"
import { useLanguageHelper } from "@helpers/LanguageHelper"
import { appLogo } from "@helpers/common"
const UpdateVersion = () => {
  const { translation } = useLanguageHelper()

  const APP_STORE = "https://apps.apple.com/tt/app/beder-l-explore-travel/id1609301338?uo=2"
  const PLAY_STORE = "https://play.google.com/store/apps/details?id=com.bederapp&gl=ES"

  const redirectToAppStores = async () => {
    if (Platform.OS === "ios") {
      await Linking.canOpenURL(APP_STORE)
      Linking.openURL(APP_STORE)
    } else {
      await Linking.canOpenURL(PLAY_STORE)
      Linking.openURL(PLAY_STORE)
    }
  }

  return (
    <SafeAreaa edges={["top"]} style={styles.safeArea}>
      <Image style={styles.appLogo} resizeMode="contain" source={appLogo} />
      <Label22Bold style={styles.title}>{translation("VERSION.TITLE")}</Label22Bold>
      <Label16 style={styles.description}>{translation("VERSION.DESCRIPTION")}</Label16>
      <TouchableOpacity onPress={redirectToAppStores} style={styles.button} activeOpacity={0.8}>
        <Label16 style={styles.buttonText}>{translation("VERSION.BUTTON")}</Label16>
      </TouchableOpacity>
    </SafeAreaa>
  )
}

export default UpdateVersion
