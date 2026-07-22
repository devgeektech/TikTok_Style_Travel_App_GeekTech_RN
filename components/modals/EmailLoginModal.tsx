import { CustomModal } from "./CustomModal"

import { Heading3, AppButton, Heading5, Input, ErrorText } from "@components"
import { loginValidationSchema } from "@modules/auth/menu"
import { useNavigation } from "@react-navigation/native"
import { authLoginAction } from "@redux/auth/AuthActions"
import { EmailLoginStyle } from "@styles/EmailLoginModal"
import { Formik } from "formik"
import React from "react"
import { useEffect } from "react"
import { TouchableOpacity, View } from "react-native"
import { useDispatch, useSelector } from "react-redux"
import Theme from "@styles/Theme"
import { useLanguageHelper } from "@helpers/LanguageHelper"

export const EmailLoginModal = ({ ...rest }) => {
  const { onPress = () => null, onForgetPassword = () => null, onClose = () => null } = rest
  const dispatch = useDispatch()
  const navigation = useNavigation()
  const userInfo = useSelector((state) => state?.auth)

  useEffect(() => {
    if (userInfo?.loginCompleted) {
      onPress()
    }
  }, [userInfo])
  const handleClose = (isOnPress) => {
    if (isOnPress) {
      onPress()
    } else {
      onClose()
    }
  }

  const { translation } = useLanguageHelper()

  return (
    <CustomModal onClose={() => handleClose(false)} {...rest}>
      <Formik
        validationSchema={loginValidationSchema}
        onSubmit={(values) => {
          dispatch(authLoginAction(values))
        }}
        initialValues={{ email: "", password: "" }}
      >
        {({
          values,
          setFieldValue,
          errors,
          touched,
          handleSubmit,
          isSubmitting,
          setSubmitting,
        }) => {
          return (
            <View style={EmailLoginStyle.modalContainer}>
              <Heading3 style={EmailLoginStyle.txt}>{translation("LOGIN.WELCOME")}</Heading3>
              <View style={EmailLoginStyle.spacer} />
              <Input
                value={values.email}
                onChangeText={(txt: string) => setFieldValue("email", txt)}
                keyboardType={"email-address"}
                placeholder={"Email"}
                iconName={"mail"}
                placeholderTextColor={Theme.ui.grey6}
              />
              {touched.email && errors.email && <ErrorText>{translation(errors.email)}</ErrorText>}
              <View style={EmailLoginStyle.spacer} />
              <Input
                value={values.password}
                onChangeText={(txt: string) => setFieldValue("password", txt)}
                passwordFiled={true}
                placeholder={"Password"}
                iconName={"lock"}
                placeholderTextColor={Theme.ui.grey6}
              />
              {touched.password && errors.password && (
                <ErrorText>{translation(errors.password)}</ErrorText>
              )}
              <AppButton
                loading={userInfo?.loading}
                onPress={() => {
                  handleSubmit()
                }}
                btnStyle={EmailLoginStyle.btn}
                btnTitle={"Log in"}
              />
              <TouchableOpacity onPress={onForgetPassword}>
                <Heading5 style={EmailLoginStyle.txt2}>
                  {translation("LOGIN.FORGOT_PASSWORD")}
                </Heading5>
              </TouchableOpacity>
            </View>
          )
        }}
      </Formik>
    </CustomModal>
  )
}
