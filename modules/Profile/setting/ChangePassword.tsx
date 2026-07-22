import React from "react"
import { View } from "react-native"
import { KeyboardAwareScrollView } from "react-native-keyboard-aware-scroll-view"
import { Formik } from "formik"
import { useDispatch, useSelector } from "react-redux"

import { Input, AppButton } from "@components"
import { ErrorText, Heading5, Label15 } from "@components/Text"
import { settingsStyles } from "@styles/Settings"
import { changePasswordSchema } from "@modules/auth/menu"
import { changePassowrdProgress } from "@redux/user/UserActions"
import Theme from "@styles/Theme"
import { UserSelector } from "@redux/user/UserSelector"
import { useLanguageHelper } from "@helpers/LanguageHelper"

export const ChangePassoword = () => {
  const dispatch = useDispatch()
  const loading = useSelector(UserSelector.loading)
  const { translation } = useLanguageHelper()

  return (
    <>
      <View style={settingsStyles.settingConatiner}>
        <KeyboardAwareScrollView>
          <Heading5 style={settingsStyles.title}>{translation("SETTINGS.ACCOUNT")}</Heading5>
          <Formik
            validationSchema={changePasswordSchema}
            initialValues={{ currentPass: "", newPass: "", newConfirmPass: "" }}
            onSubmit={(values) => {
              const { currentPass, newPass, newConfirmPass } = values || {}
              if (newPass !== newConfirmPass) {
                return alert("Password does not match")
              }
              return dispatch(changePassowrdProgress(values))
            }}
          >
            {({ setFieldValue, errors, touched, handleSubmit, values }) => (
              <View style={settingsStyles.inputNTitleContainer}>
                <Label15 style={settingsStyles.txt}>
                  {translation("SETTINGS.CURRENT_PASSWORD")}
                </Label15>

                <Input
                  returnKeyType={"next"}
                  style={settingsStyles.input}
                  containerStyle={settingsStyles.inputContianer}
                  value={values?.currentPass}
                  onChangeText={(txt: string) => setFieldValue("currentPass", txt)}
                  placeholderTextColor={Theme.ui.grey6}
                  passwordFiled={true}
                  position={"absolute"}
                />
                {touched?.currentPass && errors?.currentPass && (
                  <ErrorText>{translation(errors.currentPass)}</ErrorText>
                )}

                <Label15 style={settingsStyles.txt}>{translation("SETTINGS.NEW_PASSWORD")}</Label15>

                <Input
                  returnKeyType={"next"}
                  style={settingsStyles.input}
                  containerStyle={settingsStyles.inputContianer}
                  value={values?.newPass}
                  onChangeText={(txt: string) => setFieldValue("newPass", txt)}
                  placeholderTextColor={Theme.ui.grey6}
                  passwordFiled={true}
                  position={"absolute"}
                />
                {touched?.newPass && errors?.newPass && (
                  <ErrorText>{translation(errors.newPass)}</ErrorText>
                )}

                <Label15 style={settingsStyles.txt}>
                  {translation("SETTINGS.CONFIRM_NEW_PASSWORD")}
                </Label15>

                <Input
                  returnKeyType={"done"}
                  style={settingsStyles.input}
                  containerStyle={settingsStyles.inputContianer}
                  value={values?.newConfirmPass}
                  onChangeText={(txt: string) => setFieldValue("newConfirmPass", txt)}
                  placeholderTextColor={Theme.ui.grey6}
                  passwordFiled={true}
                  position={"absolute"}
                />
                {touched?.newConfirmPass && errors?.newConfirmPass && (
                  <ErrorText>{translation(errors.newConfirmPass)}</ErrorText>
                )}

                <AppButton
                  btnTitle={translation("GENERAL.SAVECHANGES")}
                  btnStyle={settingsStyles.buttn}
                  textStyle={settingsStyles.btnText}
                  onPress={handleSubmit}
                  loading={loading}
                />
              </View>
            )}
          </Formik>
        </KeyboardAwareScrollView>
      </View>
    </>
  )
}
