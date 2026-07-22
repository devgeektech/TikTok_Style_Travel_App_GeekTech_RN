import { CustomModal, Input, Heading3, AppButton, ErrorText } from "@components"
import { useLanguageHelper } from "@helpers/LanguageHelper"
import { fogetPassword, forgetPassword } from "@redux/auth/AuthActions"
import { EmailLoginStyle } from "@styles/EmailLoginModal"
import Theme from "@styles/Theme"
import React, { useState } from "react"
import { View } from "react-native"
import { useDispatch } from "react-redux"

export const ForgetPasswordModal = ({ ...rest }) => {
  const [emailData, setEmailData] = useState({ email: "", isError: false })

  const dispatch = useDispatch()
  const { translation } = useLanguageHelper()

  return (
    <CustomModal {...rest}>
      <View style={EmailLoginStyle.modalContainer}>
        <Heading3 style={EmailLoginStyle.txt}>{translation("LOGIN.FORGOT_PASSWORD")}</Heading3>
        <View style={EmailLoginStyle.spacer} />

        <Input
          value={emailData.email}
          onChangeText={(txt: string) => setEmailData({ isError: false, email: txt })}
          keyboardType={"email-address"}
          placeholder={"Email"}
          iconName={"mail"}
          placeholderTextColor={Theme.ui.grey6}
        />
        {emailData.isError && <ErrorText>Email is not valid</ErrorText>}
        <AppButton
          //   loading={userInfo?.loading}
          onPress={() => {
            if (emailData.email) {
              setEmailData({ ...emailData, isError: false })
              dispatch(forgetPassword({ email: emailData.email }))
            } else {
              setEmailData({ ...emailData, isError: true })
            }
            //   handleSubmit()
          }}
          btnStyle={EmailLoginStyle.btn}
          btnTitle={translation("LOGIN.RESETPASSWORD")}
        />
      </View>
    </CustomModal>
  )
}
