import { AppIcon, AppImage } from "@components"
import { Label10, Label11 } from "@components/Text"
import { albumSelectors } from "@redux/albums/AlbumsSelectors"
import { AddContentStyle } from "@styles/AddContentStyle"
import { getSize } from "@styles/responsive"
import Theme from "@styles/Theme"
import React from "react"
import { View, TouchableOpacity } from "react-native"
import { useSelector } from "react-redux"
import { CachedImage } from "@components"

interface Props {
  title: string
  imgPath: string
  onPress: () => void
  catId: number
  selectedVideoIndex: number
}
const AddContentCategoryItem = ({
  title = "",
  imgPath = "",
  onPress = () => {},
  catId,
  selectedVideoIndex,
}: Props) => {
  const newAlbum = useSelector(albumSelectors.newAlbum)
  const enabled = newAlbum?.posts[selectedVideoIndex]?.categories?.includes(catId)

  return (
    <>
      <TouchableOpacity style={AddContentStyle.categoryBtn} onPress={onPress}>
        {enabled && (
          <View style={AddContentStyle.selectedCategory}>
            <CachedImage
              source={require("@assets/images/yellowTick.png")}
              style={{ zIndex: 1, width: 29, height: 21 }}
            />
          </View>
        )}
        <AppImage source={{ uri: imgPath }} style={AddContentStyle.categoryImg} />
        <Label10 style={[AddContentStyle.categoryBtnText]}>{title}</Label10>
      </TouchableOpacity>
    </>
  )
}

export default React.memo(AddContentCategoryItem)
