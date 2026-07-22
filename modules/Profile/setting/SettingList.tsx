import { Settings } from "@components"
import { logoutUser } from "@redux/auth/AuthActions"
import { settingsStyles } from "@styles"
import Theme from "@styles/Theme"
import React from "react"
import { Alert, View } from "react-native"
import OverlaySpinner from "react-native-loading-spinner-overlay"
import { useDispatch, useSelector } from "react-redux"
import { PDF } from "@helpers/constant"
import { useLanguageHelper } from "@helpers/LanguageHelper"

export const SettingList = ({ navigation: { navigate } }) => {
  const dispatch = useDispatch()
  const { translation } = useLanguageHelper()

  const logOut = () => {
    Alert.alert(
      translation("SETTINGS.LOGOUT_ALERT"),
      translation("SETTINGS.DOYOUREALLY"),
      [
        {
          text: "No",
          onPress: () => console.log("Cancel Pressed"),
          style: "cancel",
        },
        {
          text: translation("GENERAL.YES"),
          onPress: () => {
            dispatch(logoutUser())
          },
        },
      ],
      { cancelable: true },
    )
  }
  const { logoutLoader = false } = useSelector((state: any) => state?.auth)

  return (
    <>
      <View style={settingsStyles.parent}>
        <Settings
          iconName={"ad/user"}
          mainTitle={translation("SETTINGS.ACCOUNT")}
          subTittle1={translation("SETTINGS.MANAGE_MY_ACCOUNT")}
          secondIcon={"sl/logout"}
          subTittle2={translation("SETTINGS.LOGOUT")}
          showArrow2={false}
          onItem1Touch={() => {
            navigate("ManageAccountScreen")
          }}
          onItem2Touch={logOut}
        />
        <Settings
          iconName={"ii/notifications-outline"}
          mainTitle="GENERAL"
          subTittle1={translation("SETTINGS.PUSH_NOTIFICATIONS")}
          secondIcon={"mc/alpha-a-box-outline"}
          subTittle2={translation("SETTINGS.APP_LANGUAGE")}
          onItem1Touch={() => {
            navigate("NotificationScreen")
          }}
          onItem2Touch={() => navigate("ChangeLanguage")}
        />
        <Settings
          iconName={"feather/book-open"}
          mainTitle={translation("SETTINGS.ABOUT")}
          subTittle1={translation("SETTINGS.TERMSSERVICES")}
          secondIcon={"ad/file1"}
          subTittle2={translation("SETTINGS.PRIVACYPOLICY")}
          onItem1Touch={() => {
            navigate("PdfScreen", {
              pdfPath: PDF.termsAndServices,
              title: translation("SETTINGS.TERMSSERVICES"),
            })
          }}
          onItem2Touch={() => {
            navigate("PdfScreen", {
              pdfPath: PDF.privacyPolicy,
              title: translation("SETTINGS.PRIVACYPOLICY"),
            })
          }}
        />
        <Settings
          iconName={"ad/edit"}
          mainTitle={translation("SETTINGS.SUPPORT")}
          subTittle1={translation("SETTINGS.REPORT_PROBLEM")}
          showArrow2={false}
          onItem1Touch={() => {
            navigate("ReportProblemScreen")
          }}
          showDivider={false}
        />
      </View>
      <OverlaySpinner color={Theme.ui.appSecondaryColor} visible={logoutLoader} />
    </>
  )
}
