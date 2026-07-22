import React, { memo } from "react"
import { View, TouchableOpacity, Dimensions, StyleSheet } from "react-native"
import Theme from "@styles/Theme"
import { CachedImage, AppIcon, Label16Bold, Label12 } from "@components"
import Sound from "react-native-sound"
Sound.setCategory("Playback", true)
const { width } = Dimensions.get("window")
interface Props {
  item: any
  selectedSong: any
  lastPlayingAudio: any
  setLastPlayingAudio: (p: any) => void
  setSelectedSong: (p: any) => void
  playSong: (s: any) => void
  pauseSong: () => void
  playing: boolean
  currentSong: any
  handlePlayPause: (s: any) => void
}

const SongItem = ({ item, setSelectedSong, playing, currentSong, handlePlayPause }: Props) => {
  return (
    <TouchableOpacity
      style={styles.container}
      activeOpacity={0.7}
      onPress={() => {
        setSelectedSong(item)
      }}
    >
      <CachedImage
        style={styles.songImage}
        source={{
          uri: item?.image,
        }}
      />

      <View style={styles.detailContainer}>
        <Label16Bold style={styles.labelWhite}>{item?.title}</Label16Bold>
        <Label12 style={[styles.labelWhite, { marginTop: 3 }]}>{item?.artist}</Label12>
      </View>
      <TouchableOpacity style={styles.playPauseButton} onPress={() => handlePlayPause(item)}>
        {playing == true && currentSong?.song_id == item?.song_id ? (
          <AppIcon
            icon={{
              name: "fa/pause",
              color: Theme.custom.white,
              size: 17,
            }}
          />
        ) : (
          <AppIcon
            icon={{
              name: "fa/play",
              color: Theme.custom.white,
              size: 17,
            }}
          />
        )}
      </TouchableOpacity>
    </TouchableOpacity>
  )
}

const styles = StyleSheet.create({
  container: {
    width: width - 46,
    alignSelf: "center",
    flexDirection: "row",
    height: 60,
    marginBottom: 14,
    paddingHorizontal: 15,
    alignItems: "center",
  },
  songImage: { width: 58, height: 52, borderRadius: 5 },
  playPauseButton: {
    justifyContent: "center",
    alignItems: "center",
    padding: 20,
  },
  detailContainer: { flex: 1, justifyContent: "center", marginLeft: 20 },
  labelWhite: { color: Theme.custom.white },
})

export default memo(SongItem)
