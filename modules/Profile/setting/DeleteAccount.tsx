import { Heading4, Heading5, AppButton } from "@components"
import { settingsStyles } from "@styles/Settings"
import React from "react"
import { View } from "react-native"
import { useDispatch, useSelector } from "react-redux"
import { deleteAccontProgress } from "@redux/user/UserActions"
import { UserSelector } from "@redux/user/UserSelector"
import { useLanguageHelper } from "@helpers/LanguageHelper"

export const DeleteAccount = () => {
  const dispatch = useDispatch()

  const loading = useSelector(UserSelector.loading)
  const { translation } = useLanguageHelper()

  const renderRow = (data) => {
    return (
      <View style={settingsStyles.dotTxtContainer}>
        <Heading5 style={settingsStyles.listDot}>{"\u2022"}</Heading5>
        <Heading5 style={settingsStyles.listDotText}>{data}</Heading5>
      </View>
    )
  }
  return (
    <View style={settingsStyles.deleteAccContainer}>
      <Heading4 style={settingsStyles.deleteAccTitle}>{translation("DELETE.TITLE")}</Heading4>
      <Heading5>{translation("DELETE.IF_YOU_DELETE")}</Heading5>

      {renderRow(translation("DELETE.POINT1"))}
      {renderRow(translation("DELETE.POINT2"))}
      {renderRow(translation("DELETE.POINT3"))}
      {renderRow(translation("DELETE.POINT4"))}
      <AppButton
        btnTitle={translation("GENERAL.DELETE")}
        btnStyle={settingsStyles.deleteAccBtn}
        textStyle={settingsStyles.deleteAccTxt}
        onPress={async () => {
          dispatch(deleteAccontProgress())
        }}
        loading={loading}
      />
    </View>
  )
}
