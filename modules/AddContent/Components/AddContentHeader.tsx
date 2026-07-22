import { Label15, Heading3 } from "@components"
import { useLanguageHelper } from "@helpers/LanguageHelper"
import { AddUpdateAlbumStyle } from "@styles/AddUpdateAlbumStyle"
import React from "react"
import { View, TouchableOpacity } from "react-native"

interface IProps {
  onCancel: Function
  shadow: boolean
}

function AddContentHeader(props: IProps) {
  const { translation } = useLanguageHelper()

  return (
    <View style={[AddUpdateAlbumStyle.header, props.shadow && AddUpdateAlbumStyle.headerShadow]}>
      <TouchableOpacity
        activeOpacity={0.9}
        style={[AddUpdateAlbumStyle.cancelTextBtn]}
        onPress={() => props.onCancel()}
      >
        <Label15 style={AddUpdateAlbumStyle.cancelText}>{translation("GENERAL.CANCEL")}</Label15>
      </TouchableOpacity>
      <Heading3 style={AddUpdateAlbumStyle.headerTitle}>
        {translation("ADDCONTENT.ADDCONTENT")}
      </Heading3>
    </View>
  )
}

export default AddContentHeader
