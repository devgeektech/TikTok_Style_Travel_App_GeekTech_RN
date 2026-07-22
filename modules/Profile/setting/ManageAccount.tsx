import { Settings } from "@components/"
import { useLanguageHelper } from "@helpers/LanguageHelper"
import { settingsStyles } from "@styles/Settings"
import React from "react"
import { View } from "react-native"

export const ManageAccount = ({ navigation: { navigate } }) => {
  const { translation } = useLanguageHelper()

  return (
    <View style={settingsStyles.manageContainer}>
      <Settings
        mainTitle={translation("SETTINGS.ACCOUNT")}
        subTittle1={translation("GENERAL.PASSWORD")}
        onItem1Touch={() => {
          navigate("ChangePassowordScreen")
        }}
        onItem2Touch={() => {
          navigate("PersonalDatascreen")
        }}
        subTittle2={translation("SETTINGS.PERSONAL_DATA")}
        showArrow2={true}
      />
      <Settings
        showDivider={false}
        mainTitle={translation("SETTINGS.ACCOUNTCONTROL")}
        subTittle1={translation("SETTINGS.DELETEACCOUNT")}
        onItem1Touch={() => navigate("DeleteAccountscreen")}
        showArrow2={false}
      />
    </View>
  )
}
