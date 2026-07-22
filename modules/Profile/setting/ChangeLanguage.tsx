import { settingsStyles } from "@styles/Settings"
import React, { useCallback, useEffect, useState } from "react"
import { View, TouchableOpacity } from "react-native"

import { Heading2, List, Body15, AppIcon } from "@components"
import Theme from "@styles/Theme"
import { useLanguageHelper } from "@helpers/LanguageHelper"
import StorageHelper from "@helpers/StorageHelper"
import { useDispatch, useSelector } from "react-redux"
import { changeLanguageState } from "@redux/user/UserActions"
import { useAmplitude } from "@hooks/useAmplitude"
import { UserSelector } from "@redux/user/UserSelector"
import { updateLanguage, languages } from "@helpers/UtilsHelper"

function ChangeLanguage(props) {
  const [language, setDefaultLanguage] = useState({
    key: "es",
    title: "Spanish",
  })
  const { changeLanguage } = useLanguageHelper()
  const dispatch = useDispatch()
  const user = useSelector(UserSelector.currentUser)
  const [ampInstance] = useAmplitude()

  const { navigation = {} } = props || {}

  useEffect(() => {
    StorageHelper.getItem(StorageHelper.StorageKeys.LOCALE).then((res) => {
      if (res) {
        const lang = updateLanguage(res)
        setDefaultLanguage(lang)
      }
    })
  }, [])

  const onPressChangeLang = useCallback((key: string) => {
    const lang = updateLanguage(key)

    ampInstance.logEvent("LANGUAGE_SELECTED", {
      user_id: user.user_id,
      username: user.username,
      event_trigger_from: "Change language screen",
      data: {
        new_lang: lang,
        current_lang: language,
      },
    })

    setDefaultLanguage(lang)

    changeLanguage(key)
    dispatch(changeLanguageState(key))
  }, [])

  const RenderItem = ({ item, index }) => (
    <TouchableOpacity
      style={[
        settingsStyles.languageListItem,
        index !== languages?.length - 1 && settingsStyles.bottomBorder,
      ]}
      onPress={() => onPressChangeLang(item?.key)}
    >
      <Body15 style={settingsStyles.languageText}>{item.title}</Body15>
      {item?.key === language.key && (
        <AppIcon icon={{ name: "mc/check", color: Theme.brand.primary, size: 20 }} />
      )}
    </TouchableOpacity>
  )

  return (
    <View style={settingsStyles.settingConatiner}>
      <Heading2 style={[settingsStyles.title, settingsStyles.capitalText]}>General</Heading2>
      <List
        data={languages}
        style={{ marginTop: 8 }}
        keyExtractor={({ key }) => key}
        renderItem={({ item, index }) => <RenderItem item={item} index={index} />}
      />
    </View>
  )
}

export default ChangeLanguage
