import { Body15, AppIcon, AppImage } from "@components"
import { AddContentStyle } from "@styles/AddContentStyle"
import Theme from "@styles/Theme"
import React from "react"
import { View, TouchableOpacity } from "react-native"
import VolumeSliders from "./VolumeSliders"
import { useKeyboardStatus } from "@hooks/useKeyboardStatus"
import { useLanguageHelper } from "@helpers/LanguageHelper"
interface Props {
  onSave?: () => void
  onGoBack?: () => void
  onMute?: () => void
  mute?: boolean
  selectedAffect: any
  selectedSong: any
  videoVolume: number
  setVideoVolume: (v: number) => void
  setSongVolume: (v: number) => void
  songVolume: number
}

const EditVideoHeader = ({
  onSave,
  onMute,
  onGoBack,
  mute,
  selectedAffect,
  selectedSong,
  videoVolume,
  setVideoVolume,
  setSongVolume,
  songVolume,
}: Props) => {
  const isOpen = useKeyboardStatus()
  const { translation } = useLanguageHelper()

  return (
    <View style={AddContentStyle.btnContainer}>
      <View style={AddContentStyle.headerBtnContainer}>
        <TouchableOpacity
          activeOpacity={0.7}
          onPress={onSave}
          style={AddContentStyle.headerSaveBtn}
        >
          <Body15 style={AddContentStyle.headerSaveBtnText}>{translation("GENERAL.SAVE")}</Body15>
        </TouchableOpacity>

        <TouchableOpacity
          activeOpacity={0.7}
          onPress={onMute}
          style={AddContentStyle.headerSpeakerBtnImg}
        >
          <AppImage
            source={
              mute
                ? require("@assets/images/speaker_mute.png")
                : require("@assets/images/speaker.png")
            }
            defaultSource={
              mute
                ? require("@assets/images/speaker_mute.png")
                : require("@assets/images/speaker.png")
            }
            style={AddContentStyle.headerSpeakerBtnImg}
          />
        </TouchableOpacity>
        <TouchableOpacity
          activeOpacity={0.7}
          onPress={onGoBack}
          style={AddContentStyle.headerCloseBtn}
        >
          <AppIcon
            icon={{
              name: "ad/close",
              color: Theme.custom.white,
              size: 25,
            }}
          />
        </TouchableOpacity>
      </View>
      {isOpen == false && selectedSong && selectedAffect.isMusic == true && (
        <VolumeSliders
          videoVolume={videoVolume}
          setVideoVolume={setVideoVolume}
          songVolume={songVolume}
          setSongVolume={setSongVolume}
        />
      )}
    </View>
  )
}

export default React.memo(EditVideoHeader)
