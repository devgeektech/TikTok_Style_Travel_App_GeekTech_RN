import { AppIcon, AppImage } from "@components"
import { IFileType } from "@helpers/s3_upload"
import { IPostData } from "@redux/posts/IPostTypes"
import { AddContentStyle } from "@styles/AddContentStyle"
import Theme from "@styles/Theme"
import React, { useRef } from "react"
import { TouchableOpacity, View } from "react-native"
import VideoPlayer from "react-native-video"

interface Props {
  item: any
  index: number
  editVideo: (post: IPostData) => void
  onRemove: (file: IFileType) => void
  onPress: (index: number, post: IPostData) => void
  selectedIndex: number
}

const AddContentVideoItem = ({
  item,
  index,
  editVideo = (post) => {},
  onRemove = (file) => {},
  onPress = (index, post) => {},
  selectedIndex = 0,
}: Props) => {
  const videoRef = useRef()

  const isSelected = selectedIndex === index

  return (
    <>
      {isSelected ? (
        <AppImage
          source={require("@assets/images/selected_content.png")}
          style={AddContentStyle.selectedVideoIcon}
        />
      ) : (
        <></>
      )}
      <TouchableOpacity
        style={[
          AddContentStyle.videoThumbnailContainer,
          isSelected && AddContentStyle.videoSelected,
        ]}
        onPress={() => {
          onPress(index, item)
        }}
      >
        {!isSelected && <View style={AddContentStyle.transparentView} />}
        <TouchableOpacity
          style={AddContentStyle.videoRemove}
          activeOpacity={0.9}
          onPress={() => {
            onRemove(item?.file)
          }}
        >
          <AppIcon icon={{ name: "ad/minus", color: Theme.ui.lightBlack, size: 20 }} />
        </TouchableOpacity>
        <VideoPlayer
          paused={true}
          source={{ uri: item?.file ? item?.file?.uri : item?.fileStorage_url }}
          ref={videoRef}
          resizeMode="cover"
          style={AddContentStyle.videoThumbnail}
          preferredForwardBufferDuration={10}
          onLoad={() => {
            videoRef.current?.seek(5)
          }}
        />
        <TouchableOpacity
          style={AddContentStyle.thumbnailPen}
          activeOpacity={0.9}
          onPress={() => {
            editVideo(item)
          }}
        >
          <AppIcon icon={{ name: "mc/pencil-outline", color: Theme.custom.white, size: 20 }} />
        </TouchableOpacity>
      </TouchableOpacity>
    </>
  )
}

export default React.memo(AddContentVideoItem)
