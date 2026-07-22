import NotificationScreen from "@modules/Profile/setting/NotificationScreen/NotificationScreen"
import ChangeLanguage from "@modules/Profile/setting/ChangeLanguage"
import { ChangePassoword } from "@modules/Profile/setting/ChangePassword"
import { DeleteAccount } from "@modules/Profile/setting/DeleteAccount"
import { ManageAccount } from "@modules/Profile/setting/ManageAccount"
import { PersonalData } from "@modules/Profile/setting/PersonalData"
import { ReportProblem } from "@modules/Profile/setting/ReportProblem"
import { SettingList } from "@modules/Profile/setting/SettingList"
import { createStackNavigator } from "@react-navigation/stack"
import Theme from "@styles/Theme"
import React from "react"
import { useLanguageHelper } from "@helpers/LanguageHelper"
const Stack = createStackNavigator()

export const SettingStack = () => {
  const { translation } = useLanguageHelper()

  return (
    <Stack.Navigator
      screenOptions={{
        headerTitleAlign: "center",
        headerBackTitleVisible: false,
        headerTintColor: Theme.ui.secondaryCta,
      }}
    >
      <Stack.Screen
        name={"SettingListScreen"}
        component={SettingList}
        options={{ headerTitle: translation("SETTINGS.TITLE") }}
      />
      <Stack.Screen
        name={"ManageAccountScreen"}
        component={ManageAccount}
        options={{ headerTitle: translation("SETTINGS.MANAGE_MY_ACCOUNT") }}
      />
      <Stack.Screen
        name={"ChangePassowordScreen"}
        component={ChangePassoword}
        options={{ headerTitle: translation("SETTINGS.MANAGE_MY_ACCOUNT") }}
      />
      <Stack.Screen
        name={"DeleteAccountscreen"}
        component={DeleteAccount}
        options={{ headerTitle: translation("SETTINGS.MANAGE_MY_ACCOUNT") }}
      />
      <Stack.Screen
        name={"PersonalDatascreen"}
        component={PersonalData}
        options={{ headerTitle: translation("SETTINGS.PERSONAL_DATA") }}
      />

      <Stack.Screen
        name={"ChangeLanguage"}
        component={ChangeLanguage}
        options={{ headerTitle: translation("SETTINGS.APP_LANGUAGE") }}
      />
      <Stack.Screen
        name={"NotificationScreen"}
        component={NotificationScreen}
        options={{ headerTitle: translation("SETTINGS.PUSH_NOTIFICATIONS") }}
      />
      <Stack.Screen
        name={"ReportProblemScreen"}
        component={ReportProblem}
        options={{ headerTitle: translation("SETTINGS.REPORT_PROBLEM") }}
      />
    </Stack.Navigator>
  )
}
