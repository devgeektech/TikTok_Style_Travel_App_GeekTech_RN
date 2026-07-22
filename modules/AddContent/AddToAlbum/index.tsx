import { Body15, Label19Bold, AppImage, Loader, List, CachedBackgroundImage } from "@components"
import { AddUpdateAlbumStyle } from "@styles/AddUpdateAlbumStyle"
import React, { useEffect } from "react"
import { useDispatch, useSelector } from "react-redux"
import { View, TouchableOpacity } from "react-native"
import AddContentHeader from "../Components/AddContentHeader"
import {
  changeDayNewAlbum,
  changeThumbnailNewAlbum,
  changeTitleNewAlbum,
  getUserAlbums,
} from "@redux/albums/AlbumsActions"
import { Heading2, Heading3 } from "@components/Text"
import { SafeAreaView } from "react-native-safe-area-context"
import { formatDataForColumnList } from "@helpers/UtilsHelper"

const AddToAlbum = (props) => {
  const { navigation = {} } = props || {}

  const dispatch = useDispatch()
  const { userAlbums = {} } = useSelector((state) => state?.albums)
  const { progress: albumLoading, data: albumsData = [] } = userAlbums || {}

  //get albums
  useEffect(() => {
    let focus = navigation.addListener("focus", () => {
      dispatch(getUserAlbums())
    })

    return function cleanUp() {
      focus = null
    }
  }, [])

  const onCancel = () => {
    return navigation.goBack()
  }

  const onGoBack = () => {
    return navigation?.goBack()
  }

  const onSelectAlbum = (album, index) => {
    dispatch(changeDayNewAlbum(album.days))
    dispatch(changeTitleNewAlbum(album.album_name))
    dispatch(changeThumbnailNewAlbum(album.thumbnail))

    navigation.navigate("CreateContentScreen", {
      albumId: album.album_id,
      albumUpdate: true,
    })
  }

  const RenderItem = ({ item, index }) => {
    if (item.empty == true)
      return (
        <View style={[AddUpdateAlbumStyle.albumCardBtn, AddUpdateAlbumStyle.itemInvisible]}></View>
      )
    return (
      <TouchableOpacity
        style={AddUpdateAlbumStyle.albumCardBtn}
        activeOpacity={0.8}
        onPress={() => onSelectAlbum(item, index)}
      >
        <CachedBackgroundImage
          source={{ uri: item.thumbnail }}
          style={AddUpdateAlbumStyle.albumCoverImg}
          imageStyle={{ borderRadius: 20 }}
        >
          <View style={AddUpdateAlbumStyle.textBackground}>
            <Label19Bold style={AddUpdateAlbumStyle.nameStyle}> {item?.album_name}</Label19Bold>
          </View>
        </CachedBackgroundImage>
      </TouchableOpacity>
    )
  }

  return (
    <SafeAreaView style={AddUpdateAlbumStyle.safeArea}>
      <AddContentHeader onCancel={() => onCancel()} shadow={false} />
      <View style={{ flex: 1 }}>
        {albumLoading ? (
          <Loader />
        ) : (
          <List
            data={formatDataForColumnList(albumsData, 2)}
            numColumns={2}
            showsVerticalScrollIndicator={false}
            keyExtractor={(item, index) => `${index}`}
            contentContainerStyle={AddUpdateAlbumStyle.contentContainerStyle}
            columnWrapperStyle={AddUpdateAlbumStyle.columnWrapperStyle}
            renderItem={({ item, index }) => <RenderItem item={item} index={index} />}
          />
        )}
      </View>
    </SafeAreaView>
  )
}

export default AddToAlbum
