import { Heading3, AppImage } from "@components"
import { AddUpdateAlbumStyle } from "@styles/AddUpdateAlbumStyle"
import React from "react"
import { useDispatch } from "react-redux"
import { View, TouchableOpacity } from "react-native"
import AddContentHeader from "../Components/AddContentHeader"
import { SafeAreaView } from "react-native-safe-area-context"
import { newAlbumStart } from "@redux/albums/AlbumsActions"
import { useLanguageHelper } from "@helpers/LanguageHelper"

const AddEditAlbum = (props) => {
  const { navigation = {} } = props || {}

  const dispatch = useDispatch()

  const onPressNewAlbum = () => {
    return navigation.navigate("CreateContentScreen")
  }

  const onPressUpdateAlbum = () => {
    return navigation.navigate("UpdateAlbumScreen")
  }

  const onCancel = () => {
    dispatch(newAlbumStart())

    return navigation.goBack()
  }

  const RenderBtn = ({ title = "", onPress = () => {} }) => (
    <TouchableOpacity
      style={AddUpdateAlbumStyle.btnContainer}
      activeOpacity={0.8}
      onPress={onPress}
    >
      <Heading3 style={AddUpdateAlbumStyle.btnTextStyle}>{title}</Heading3>
    </TouchableOpacity>
  )
  const { translation } = useLanguageHelper()

  return (
    <SafeAreaView style={AddUpdateAlbumStyle.safeArea}>
      <View style={AddUpdateAlbumStyle.wrapper}>
        <AddContentHeader onCancel={onCancel} shadow={false} />
        <View style={AddUpdateAlbumStyle.bodyWrapper}>
          <RenderBtn title={translation("ADDCONTENT.NEWALBUM")} onPress={onPressNewAlbum} />
          <AppImage
            source={require("@assets/images/vertical_line.png")}
            style={{ width: 2, height: "70%" }}
          />
          <RenderBtn title={translation("ADDCONTENT.ADD_TO_ALBUM")} onPress={onPressUpdateAlbum} />
        </View>
      </View>
    </SafeAreaView>
  )
}

export default AddEditAlbum
