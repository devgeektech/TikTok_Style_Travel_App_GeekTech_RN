import { Heading3, AppButton, CardButton, Heading5, CustomModal, Label14 } from "@components"
import { googleSignIn, facebookSignIn, appleSignIn } from "@helpers/SocialLogins"
import { CONSTANTS } from "@helpers/constant"
import { GoogleSignin } from "@react-native-google-signin/google-signin"
import theme from "@styles/Theme"
import { getHeight } from "@styles/responsive"
import React, { useEffect } from "react"
import { Dimensions, StyleSheet, TouchableOpacity, View, Platform } from "react-native"
import { useLanguageHelper } from "@helpers/LanguageHelper"
const { height } = Dimensions.get("window")

export const LoginModal = ({ ...rest }) => {
  const {
    onPress = () => null,
    onClose = () => null,
    onForgetPassword = () => null,
    onSocialLoginStart = () => null,
    onSuccess = () => null,
    onFailure = () => null,
    title = "",
    signInTxt = "",
    showFooter = true,
    btnTitle = "",
  } = rest

  const { translation } = useLanguageHelper()

  useEffect(() => {
    GoogleSignin.configure({
      webClientId: CONSTANTS.ENV_VAR.GOOGLE_WEB_CLIENT_ID,
    })
  }, [])

  const handleClose = (isOnPress) => {
    if (isOnPress) {
      onPress()
    } else {
      onClose()
    }
  }

  return (
    <CustomModal onClose={() => handleClose(false)} {...rest}>
      <View style={styles.modalContainer}>
        <Heading3 style={styles.txt}>{title}</Heading3>
        <AppButton
          onPress={() => {
            handleClose(true)
          }}
          btnStyle={styles.btn}
          btnTitle={btnTitle}
        />
        <View style={styles.txtContiner}>
          <View style={styles.divider} />

          <Label14 style={styles.txt2}>{signInTxt}</Label14>
          <View style={styles.divider} />
        </View>
        <View style={styles.container}>
          {Platform.OS === "ios" && (
            <CardButton
              source={require("@assets/apple.png")}
              onPress={() => {
                onSocialLoginStart()
                appleSignIn().then(onSuccess).catch(onFailure)
              }}
            />
          )}
          {/* <CardButton
            onPress={() => {
              onSocialLoginStart()
              facebookSignIn().then(onSuccess).catch(onFailure)
            }}
            source={require("@assets/facebook.png")}
          /> */}
          <CardButton
            onPress={() => {
              onSocialLoginStart()
              googleSignIn().then(onSuccess).catch(onFailure)
            }}
            source={require("@assets/gmail.png")}
          />
        </View>
        {showFooter && (
          <TouchableOpacity onPress={onForgetPassword}>
            <Label14 style={styles.txt3}>{translation("LOGIN.FORGOT_PASSWORD")}</Label14>
          </TouchableOpacity>
        )}
      </View>
    </CustomModal>
  )
}

const styles = StyleSheet.create({
  txt: {
    fontWeight: "700",
    textAlign: "center",
  },
  btn: {
    padding: 12,
    marginVertical: 20,
    shadowColor: theme.ui.cardShadow,
    shadowOffset: { width: 1, height: 2 },
    shadowOpacity: 0.5,
    shadowRadius: 2,
    elevation: 2,
  },
  txt3: {
    color: theme.text.title,
    textAlign: "center",
    marginTop: 20,
  },
  container: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-evenly",
    marginTop: 32,
  },
  divider: {
    color: theme.ui.horizontalLine,
    borderWidth: 0.5,
    width: 100,
    marginHorizontal: 20,
  },
  txt2: {
    color: theme.text.title,
  },
  txtContiner: { flexDirection: "row", alignItems: "center", justifyContent: "center" },
  modalContainer: {
    paddingHorizontal: 20,
    flex: 1,
    paddingBottom: getHeight(7),
    paddingTop: getHeight(4),
  },
})
