import { Heading3, BackgroundImage, AppIcon, Input, Label12 } from "@components/"
import Theme from "@styles/Theme"
import { ProfileStyle } from "@styles/profile"
import React from "react"
import { useEffect, useState, useRef } from "react"
import { View } from "react-native"
import { RectButton } from "react-native-gesture-handler"
import { useLanguageHelper } from "@helpers/LanguageHelper"

const deletIcons = {
  name: "fo/trash",
  color: Theme.ui.trashIcon,
  size: 25,
}

export const AlbumCard = (props: any) => {
  const {
    album_name = "",
    days = "1 day",
    thumbnail = null,
    onCardPress = () => null,
    posts = [],
    isEditing = false,
    album_id = null,
    onNameChange,
    onDeleteAlbum = () => null,
  } = props || {}

  const [albumName, setAlbumName] = useState("")
  useEffect(() => {
    setAlbumName(album_name)
  }, [album_name])

  const { translation } = useLanguageHelper()

  return (
    <RectButton onPress={onCardPress} activeOpacity={0} style={ProfileStyle.containerBtn}>
      <View style={ProfileStyle.albumStyle}>
        <View style={ProfileStyle.albumTitleWraper}>
          {isEditing == true ? (
            <Input
              maxLength={20}
              editable={true}
              containerStyle={ProfileStyle.isEditingAlbumCard}
              style={ProfileStyle.cardTitle}
              value={albumName.toUpperCase()}
              onChangeText={(txt) => {
                setAlbumName(txt)
                onNameChange(txt)
              }}
            />
          ) : (
            <Heading3
              adjustsFontSizeToFit
              numberOfLines={2}
              style={ProfileStyle.isNotEditingAlbumCard}
            >
              {albumName.toUpperCase()}
            </Heading3>
          )}
        </View>
        <BackgroundImage style={ProfileStyle.cardBackgroundImage} source={{ uri: thumbnail }}>
          <View />
          <View style={ProfileStyle.backgroundIcon}>
            <AppIcon
              icon={{
                name: "et/controller-play",
                color: "white",
                size: 60,
              }}
            />
          </View>
          {isEditing ? (
            <RectButton onPress={() => onDeleteAlbum()} style={ProfileStyle.deletBTnContainer}>
              <AppIcon icon={deletIcons} />
            </RectButton>
          ) : (
            <View />
          )}
        </BackgroundImage>
        <View style={ProfileStyle.bottomView}>
          <AppIcon
            icon={{
              name: "mc/timer-sand",
              color: "black",
              size: 22,
            }}
          />
          <Label12 style={ProfileStyle.cardFooter}>
            {days + " " + translation("GENERAL.DAYS")}
          </Label12>
          <AppIcon
            icon={{
              name: "et/controller-play",
              color: "black",
              size: 22,
            }}
          />
          <Label12 style={ProfileStyle.cardFooter}>
            {posts.length + " " + translation("GENERAL.VIDEOS")}
          </Label12>
        </View>
      </View>
    </RectButton>
  )
}
