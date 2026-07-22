import {
  AppImage,
  SafeAreaa,
  AppButton,
  LoginModal,
  EmailLoginModal,
  AppStatuBar,
  ForgetPasswordModal,
  BackgroundVideo,
} from "@components"
import { appLogo, closeModal, openModal } from "@helpers/common"
import { checkStoreUserAndLogin, socialLoginAction } from "@redux/auth/AuthActions"
import { AuthScreenStyle } from "@styles/AuthScreenStyle"
import Theme from "@styles/Theme"
import React, { useEffect, useRef, useState } from "react"
import { ScrollView, View } from "react-native"
import OverlaySpinner from "react-native-loading-spinner-overlay"
import { useDispatch, useSelector } from "react-redux"
import { getAirports } from "@redux/airports/AirportActions"
import { useLanguageHelper } from "@helpers/LanguageHelper"
import { useAmplitude } from "@hooks/useAmplitude"
import { fetchVersion } from "@redux/version/VersionAction"

export const AuthScreen = ({ navigation, route }: any) => {
  const [showButtons, setShowButtons] = useState(true)
  const [loading, setLoading] = useState(false)
  const [modalData, setModalData] = useState({
    title: "",
    showFooter: true,
    signInTxt: "",
    btnTitle: "",
    isSignUp: false,
  })
  const loginModalRef = useRef(null)
  const emailLoginRef = useRef(null)
  const forgetpasswordRef = useRef(null)

  const { initLoading = false } = useSelector((state: any) => state?.auth)

  const [ampInstance] = useAmplitude()

  const dispatch = useDispatch()
  const { isLogOut = false } = route?.params || {}
  useEffect(() => {
    if (!isLogOut) {
      dispatch(checkStoreUserAndLogin())
    }
  }, [route?.params])

  useEffect(() => {
    let focus = navigation.addListener("focus", () => {
      if (loginModalRef.current) closeModal(loginModalRef.current)
      if (forgetpasswordRef.current) closeModal(forgetpasswordRef.current)
      if (emailLoginRef.current) closeModal(emailLoginRef.current)
    })

    return function cleanUp() {
      focus = null
    }
  }, [])

  useEffect(() => {
    // check the version with server
    dispatch(fetchVersion())
    dispatch(getAirports())
  }, [])

  const { translation } = useLanguageHelper()

  return (
    <>
      <BackgroundVideo source={require("@assets/videos/login.mp4")} />
      <AppStatuBar barStyle={"light-content"} />
      <ScrollView contentContainerStyle={{ flex: 1 }}>
        <SafeAreaa>
          <View style={AuthScreenStyle.container}>
            <View style={AuthScreenStyle.appLogoContainer}>
              <AppImage style={AuthScreenStyle.appLogo} source={appLogo} />
            </View>
            {showButtons && !initLoading && (
              <View style={AuthScreenStyle.btnsContainer}>
                <AppButton
                  onPress={() => {
                    setModalData({
                      title: translation("LOGIN.WELCOME"),
                      showFooter: true,
                      signInTxt: translation("LOGIN.OR_LOGIN_WITH"),
                      btnTitle: translation("LOGIN.LOGIN_WITH_EMAIL"),
                      isSignUp: false,
                    })
                    setShowButtons(false)
                    openModal(loginModalRef.current)
                  }}
                  textStyle={AuthScreenStyle.loginButtonTxt}
                  btnStyle={AuthScreenStyle.loginButton}
                  btnTitle={"Log in"}
                />
                <AppButton
                  textStyle={AuthScreenStyle.signUpButtonTxt}
                  btnStyle={AuthScreenStyle.signUpButton}
                  btnTitle={translation("GENERAL.SIGNUP")}
                  onPress={() => {
                    setModalData({
                      title: translation("LOGIN.REGISTER_HEADER"),
                      showFooter: false,
                      signInTxt: translation("LOGIN.OR_REGISTER_WITH"),
                      btnTitle: translation("LOGIN.REGISTER_WITH_EMAIL"),
                      isSignUp: true,
                    })
                    setShowButtons(false)
                    openModal(loginModalRef.current)
                  }}
                />
              </View>
            )}
          </View>
        </SafeAreaa>
      </ScrollView>
      <LoginModal
        onForgetPassword={() => {
          closeModal(loginModalRef.current)
          openModal(forgetpasswordRef.current)
        }}
        bottomSheetRef={loginModalRef}
        onClose={() => setShowButtons(true)}
        onSocialLoginStart={() => setLoading(true)}
        onPress={() => {
          setShowButtons(false)
          closeModal(loginModalRef.current)
          !modalData.isSignUp && openModal(emailLoginRef.current)
          if (modalData.isSignUp) {
            navigation.navigate("AppIntroScreen")
          }
        }}
        onSuccess={(res: any) => {
          dispatch(socialLoginAction({ email: res.profile.email }))
          setLoading(false)
          ampInstance.logEvent("LOGIN", {
            email: res.profile.email,
            event_trigger_from: "Login screen social modal",
          })
        }}
        onFailure={(err: any) => {
          setLoading(false)
        }}
        onOpen={() => setShowButtons(false)}
        {...modalData}
      />
      <EmailLoginModal
        onForgetPassword={() => {
          closeModal(emailLoginRef.current)
          openModal(forgetpasswordRef.current)
        }}
        onOpen={() => setShowButtons(false)}
        onPress={() => {
          closeModal(emailLoginRef.current)

          ampInstance.logEvent("LOGIN", {
            email: emailLoginRef.current,
            event_trigger_from: "Login screen email modal",
          })
        }}
        onClose={() => setShowButtons(true)}
        bottomSheetRef={emailLoginRef}
      />
      <ForgetPasswordModal
        onOpen={() => setShowButtons(false)}
        onPress={() => closeModal(forgetpasswordRef.current)}
        onClosed={() => setShowButtons(true)}
        bottomSheetRef={forgetpasswordRef}
      />

      <OverlaySpinner color={Theme.ui.appSecondaryColor} visible={initLoading || loading} />
    </>
  )
}
