import { SignUp } from "./SignUp"
import { signUpInitialValue, signUpValidationSchema, socialSignUpValidationSchema } from "./menu"

import {
  BackgroundImage,
  Heading2,
  SafeAreaa,
  AppStatuBar,
  CachedImage,
  AppButton,
} from "@components"
import { registerUser } from "@redux/auth/AuthActions"
import Theme from "@styles/Theme"
import { getHeight } from "@styles/responsive"
import { useFormik } from "formik"
import React from "react"
import { useState, useEffect } from "react"
import { StyleSheet, View, TouchableOpacity, Platform, AppState } from "react-native"
import AppIntroSlider from "react-native-app-intro-slider"
import { KeyboardAwareScrollView } from "react-native-keyboard-aware-scroll-view"
import OverlaySpinner from "react-native-loading-spinner-overlay"
import { useDispatch, useSelector } from "react-redux"
import { KeyboardAwareView } from "react-native-keyboard-aware-view"
import { SignUpStyle } from "@styles/SignUpStyle"
import { useKeyboardStatus } from "@hooks/useKeyboardStatus"
import { useLanguageHelper } from "@helpers/LanguageHelper"
import { useAmplitude } from "@hooks/useAmplitude"
import { UserSelector } from "@redux/user/UserSelector"

export const AppIntro = ({ navigation: { navigate }, route }) => {
  const [showPagination, setShowPagination] = useState(true)
  const [activeIndex, setActiveIndex] = useState(-1)
  const { email = "", socialAttempt = false } = route?.params || {}
  const isOpen = useKeyboardStatus()
  const [ampInstance] = useAmplitude()
  const language = useSelector(UserSelector.userLanguage)

  const dispatch = useDispatch()
  const data = useFormik({
    initialValues: { ...signUpInitialValue, email, confirmEmail: email },
    validationSchema: socialAttempt ? socialSignUpValidationSchema : signUpValidationSchema,
    onSubmit: (values, actions) => {
      dispatch(registerUser(values))
    },
  })
  const userInfo = useSelector((state: any) => state?.auth)

  const isEnglish = language == "en"

  const { translation } = useLanguageHelper()

  useEffect(() => {
    AppState.addEventListener("change", onAppStateChange)

    return function cleanUp() {
      AppState.removeEventListener("change", onAppStateChange)
    }
  }, [])

  //when user closes the app without registering account
  const onAppStateChange = (state) => {
    if (state === "background") {
      ampInstance.logEvent("SIGN_IN_INCOMPLETED", {
        user_id: userInfo.user_id,
        username: userInfo.username,
        event_trigger_from: "User registration",
      })
    }
  }

  const _renderItem = ({ item }: any) => {
    return (
      <BackgroundImage style={styles.imageBackground} resizeMode="contain" source={item.image}>
        <SafeAreaa>
          <KeyboardAwareView style={item?.signUp && isOpen == false ? styles.bottomMargin : {}}>
            <KeyboardAwareScrollView
              extraHeight={getHeight(18)}
              onKeyboardDidShow={() => setShowPagination(false)}
              onKeyboardDidHide={() => setShowPagination(true)}
              scrollEnabled={socialAttempt == true ? false : true}
              extraHeight={Platform.OS === "android" ? 160 : 0}
              extraScrollHeight={Platform.OS === "android" ? 160 : 0}
            >
              <View style={socialAttempt == true ? styles.socialContainer : styles.emailContainer}>
                <Heading2 style={styles.heading}>{item.title}</Heading2>
                {item?.signUp && (
                  <SignUp data={data} disableEmail={!email} socialAttempt={socialAttempt} />
                )}
              </View>
            </KeyboardAwareScrollView>
          </KeyboardAwareView>
        </SafeAreaa>
      </BackgroundImage>
    )
  }

  const renderIcon = (iconName = "greater-than") => {
    return (
      <View style={styles.navButton}>
        <CachedImage
          style={styles.iconStyle}
          source={
            iconName === "less-than"
              ? require("@assets/images/previous.png")
              : require("@assets/images/next.png")
          }
        />
      </View>
    )
  }
  const handleSubmit = () => {
    if (userInfo?.loading === false) {
      if (data.values.termAndCondition === false) {
        alert(translation("REGISTER.MUSTACCEPT"))
        return
      }
      data.handleSubmit()
    }
  }
  const renderDoneIcon = () => {
    return (
      <TouchableOpacity
        style={styles.navButton}
        onPress={() => {
          if (userInfo?.loading === false) {
            if (data.values.termAndCondition === false) {
              alert(translation("FORMIK.MUST_ACCEPT"))
              return
            }
            data.handleSubmit()
          }
        }}
      >
        <CachedImage style={styles.iconStyle} source={require("@assets/images/next.png")} />
      </TouchableOpacity>
    )
  }

  const slides = [
    {
      key: "one",
      title: "",
      image: isEnglish
        ? require("@assets/EN/introslider1_en.png")
        : require("@assets/ES/introslider1_es.png"),
    },
    {
      key: "two",
      title: "",
      image: isEnglish
        ? require("@assets/EN/introslider2_en.png")
        : require("@assets/ES/introslider2_es.png"),
    },
    {
      key: "three",
      title: "",
      image: isEnglish
        ? require("@assets/EN/introslider3_en.png")
        : require("@assets/ES/introslider3_es.png"),
    },
    {
      key: "four",
      title: translation("REGISTER.SLIDE_4"),
      image: require("@assets/signup.png"),
      signUp: true,
    },
  ]

  return (
    <>
      <AppStatuBar />
      <AppIntroSlider
        data={slides}
        activeDotStyle={{
          backgroundColor: showPagination ? Theme.ui.dotColor : "transparent",
          marginTop: Platform.OS == "android" ? 12 : 0,
        }}
        dotStyle={{
          backgroundColor: showPagination ? Theme.ui.backgroundWhite : "transparent",
          marginTop: Platform.OS == "android" ? 12 : 0,
        }}
        style={styles.appIntro}
        renderItem={_renderItem}
        showNextButton={showPagination}
        renderNextButton={renderIcon}
        showPrevButton={showPagination}
        showDoneButton={false}
        renderPrevButton={() => renderIcon("less-than")}
        onSlideChange={(index) => {
          setActiveIndex(index)
        }}
      />
      <OverlaySpinner color={Theme.ui.appSecondaryColor} visible={userInfo?.loading} />
      {!isOpen && showPagination && activeIndex == 3 && (
        <View style={SignUpStyle.buttonContainer}>
          <AppButton
            onPress={() => {
              handleSubmit()
            }}
            btnStyle={SignUpStyle.submit}
            btnTitle={translation("GENERAL.SUBMIT")}
          />
        </View>
      )}
    </>
  )
}
const styles = StyleSheet.create({
  appIntro: { flex: 1 },
  imageBackground: {
    height: "100%",
    width: "100%",
    flex: 1,
    backgroundColor: Theme.custom.onBoardingColor,
  },
  heading: {
    color: Theme.text.labelWhite,
    textAlign: "center",
    zIndex: 10,
  },
  socialContainer: {
    marginBottom: 100,
    marginTop: 80,
  },
  emailContainer: {
    marginBottom: 100,
    marginTop: 70,
  },
  navButton: {
    justifyContent: "center",
    alignItems: "center",
    padding: 4,
    marginTop: Platform.OS == "ios" ? 11 : 18,
  },
  iconStyle: {
    height: 18,
    width: 7,
  },
  bottomMargin: { marginBottom: 60 },
})
