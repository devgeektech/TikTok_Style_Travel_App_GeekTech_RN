import { Heading1, SafeAreaa, AppButton, BackgroundVideo } from "@components"
import { useLanguageHelper } from "@helpers/LanguageHelper"
import Theme from "@styles/Theme"
import React from "react"
import { StyleSheet, View } from "react-native"

export const WelcomePage = ({ navigation: { navigate } }) => {
  const { translation } = useLanguageHelper()

  return (
    <View style={{ flex: 1 }}>
      <BackgroundVideo source={require("@assets/videos/onboarding.mp4")} />
      <SafeAreaa>
        <Heading1 style={styles.heading}> {translation("REGISTER.END_1")}</Heading1>
        <Heading1 style={styles.subTitle}>{translation("REGISTER.END_2")}</Heading1>
        <View style={styles.btnContainer}>
          <AppButton
            onPress={() => {
              navigate("BottomTabNavigator")
            }}
            btnStyle={styles.btn}
            btnTitle={translation("REGISTER.END_3")}
          />
        </View>
      </SafeAreaa>
    </View>
  )
}
const styles = StyleSheet.create({
  heading: {
    fontSize: 30,
    color: Theme.text.labelWhite,
    textAlign: "center",
    marginTop: 40,
    fontWeight: "700",
  },
  subTitle: {
    fontSize: 18,
    color: Theme.text.labelWhite,
    textAlign: "center",
    marginTop: 20,
    fontWeight: "500",
  },
  btn: {
    height: 48,
    width: "40%",
    alignSelf: "center",
    borderRadius: 20,
  },
  btnContainer: { marginBottom: 20, flex: 1, justifyContent: "flex-end" },
})
