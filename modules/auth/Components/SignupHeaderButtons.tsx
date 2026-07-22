import { AppButton } from "@components/AppButton"
import { useLanguageHelper } from "@helpers/LanguageHelper"
import StorageHelper from "@helpers/StorageHelper"
import { changeLanguageState } from "@redux/user/UserActions"
import React, { useEffect, useState } from "react"
import { View } from "react-native"
import { useDispatch } from "react-redux"
import { SignUpStyle } from "@styles/SignUpStyle"
import { updateLanguage } from "@helpers/UtilsHelper"

export const SignupHeaderButtons = () => {
  const { changeLanguage, translation } = useLanguageHelper()
  const dispatch = useDispatch()
  const [lang, setLang] = useState({
    key: "es",
    title: "Spanish",
  })

  useEffect(() => {
    StorageHelper.getItem(StorageHelper.StorageKeys.LOCALE).then((res) => {
      if (res) {
        setLanguage(res)
      }
    })
  }, [])

  const setLanguage = (key: string) => {
    const lang = updateLanguage(key)
    console.log(lang)
    setLang(lang)
    changeLanguage(key)
    dispatch(changeLanguageState(key))
  }

  return (
    <View style={SignUpStyle.headerButtonWrapper}>
      <AppButton
        btnStyle={
          lang.key === "es" ? SignUpStyle.headerActiveButton : SignUpStyle.headerButtonStyle
        }
        onPress={() => setLanguage("es")}
        textStyle={
          lang.key === "es" ? SignUpStyle.headerBtnActiveText : SignUpStyle.headerButtonTextStyle
        }
        btnTitle={translation("SETTINGS.SPANISH")}
      />
      <AppButton
        btnStyle={
          lang.key === "en" ? SignUpStyle.headerActiveButton : SignUpStyle.headerButtonStyle
        }
        onPress={() => setLanguage("en")}
        textStyle={
          lang.key === "en" ? SignUpStyle.headerBtnActiveText : SignUpStyle.headerButtonTextStyle
        }
        btnTitle={translation("SETTINGS.ENGLISH")}
      />
    </View>
  )
}
