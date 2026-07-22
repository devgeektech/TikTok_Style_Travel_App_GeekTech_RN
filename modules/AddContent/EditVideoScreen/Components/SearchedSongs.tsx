import React, { useState, useEffect } from "react"
import { ScrollView, Dimensions, StyleSheet } from "react-native"
import Theme from "@styles/Theme"

import SongItem from "./SongItem"
const { width } = Dimensions.get("window")

import SoundPlayer from "react-native-sound-player"
import { Song } from "@models/Song"

interface Props {
  selectedSong: any
  lastPlayingAudio: any
  setLastPlayingAudio: (p: any) => void
  setSelectedSong: (p: any) => void
  playSong: (s: any) => void
  pauseSong: () => void
  playing: boolean
  currentSong: any
  setCurrentSong: (s: any) => void
  data: Song[]
}

const SearchedSongs = ({
  selectedSong,
  lastPlayingAudio,
  setLastPlayingAudio,
  setSelectedSong,
  playSong,
  pauseSong,
  currentSong,
  setCurrentSong,
  data,
}: Props) => {
  const [isPlaying, setIsPlaying] = useState(false)
  useEffect(() => {
    return () => {
      SoundPlayer.pause()
    }
  }, [])

  const handlePlayPause = (item) => {
    if (currentSong !== item) {
      setCurrentSong(item)
      setIsPlaying(true)
      SoundPlayer.pause()
      SoundPlayer.playUrl(item?.url)
      SoundPlayer.seek(item?.start_time)
    } else {
      if (isPlaying == false) {
        setIsPlaying(true)
        SoundPlayer.play()
      } else {
        setIsPlaying(false)
        SoundPlayer.pause()
      }
    }
  }
  return (
    <ScrollView
      style={{ flex: 1 }}
      showsVerticalScrollIndicator={false}
      contentContainerStyle={styles.contentContainerStyle}
    >
      {data.map((song, index) => (
        <SongItem
          item={song}
          key={index}
          selectedSong={selectedSong}
          lastPlayingAudio={lastPlayingAudio}
          setLastPlayingAudio={setLastPlayingAudio}
          setSelectedSong={(s) => {
            setSelectedSong(s)
            setIsPlaying(false)
            SoundPlayer.pause()
          }}
          playSong={(song) => {
            playSong(song)
          }}
          pauseSong={() => {
            pauseSong()
          }}
          playing={isPlaying}
          currentSong={currentSong}
          handlePlayPause={handlePlayPause}
        />
      ))}
    </ScrollView>
  )
}

const styles = StyleSheet.create({
  backButton: {
    alignItems: "center",
    marginTop: 24,
    marginLeft: 19,
    alignSelf: "flex-start",
    flexDirection: "row",
  },
  backImage: { width: 11.4, height: 19.5 },
  backText: { color: Theme.custom.white, marginLeft: 7 },
  categoryBackground: {
    width: width - 46,
    height: 80,
    marginHorizontal: 23,
    marginTop: -10,
    justifyContent: "center",
  },
  imageStyle: { borderTopRightRadius: 10, borderTopLeftRadius: 10 },
  name: { color: Theme.custom.white, marginLeft: 10 },
  contentContainerStyle: { paddingTop: 16 },
})
export default SearchedSongs
