import { Body16Bold, Body11, Input, AppButton, SuccessCheck } from "@components"
import { reportProblem } from "@redux/user/UserActions"
import { reportProblemStyle as styles } from "@styles/ReportProblem"
import Theme from "@styles/Theme"
import React, { useState } from "react"
import { ScrollView, View, Text } from "react-native"
import OverlaySpinner from "react-native-loading-spinner-overlay"
import { useDispatch, useSelector } from "react-redux"
import { UserSelector } from "@redux/user/UserSelector"
import { setProblemReported } from "@redux/user/UserActions"
import { useLanguageHelper } from "@helpers/LanguageHelper"
export const ReportProblem = () => {
  const [message, setMessage] = useState("")

  const loading = useSelector(UserSelector.loading)
  const problemReported = useSelector(UserSelector.problemReported)
  const dispatch = useDispatch()
  const { translation } = useLanguageHelper()

  return (
    <>
      <View style={styles.container}>
        <ScrollView contentContainerStyle={styles.scrollView}>
          <View style={styles.scrollViewInner}>
            <Text style={styles.support}>{translation("SETTINGS.SUPPORT")}</Text>
            <View style={styles.bottomComp}>
              <Body16Bold style={styles.reportProblemTxt}>
                {translation("SETTINGS.REPORT_PROBLEM")}
              </Body16Bold>
              <Body11 style={styles.description}>
                {translation("SETTINGS.REPORT_PROBLEM_DESCRIPTION")}
              </Body11>
              <Input
                value={message}
                onChangeText={setMessage}
                containerStyle={styles.inputContainer}
                multiline
                placeholder={translation("SETTINGS.TYPE_A_REPORT")}
                style={styles.input}
              />
              <AppButton
                onPress={() => {
                  if (message.trim().length) {
                    dispatch(reportProblem({ message }))
                  } else {
                    alert(translation("SETTINGS.MESSING_IS_EMPTY"))
                  }
                }}
                btnTitle={translation("SETTINGS.REPORT")}
                btnStyle={styles.btn}
              />
            </View>
          </View>
        </ScrollView>
      </View>
      <SuccessCheck
        showSuccess={problemReported}
        onClose={() => {
          dispatch(setProblemReported(false))
          setMessage("")
        }}
      />
      <OverlaySpinner color={Theme.ui.appSecondaryColor} visible={loading} />
    </>
  )
}
