import React, { useState, useEffect, useRef } from "react"
import { Label16, CachedImage, CachedBackgroundImage, Label25Bold, Loading } from "@components"
import { View, ScrollView, TouchableOpacity, Dimensions, StyleSheet } from "react-native"
import Theme from "@styles/Theme"
import MusicSearchInput from "./MusicSearchInput"
import SongItem from "./SongItem"
const { width } = Dimensions.get("window")
import { categoriesSelectors } from "@redux/categories/CategorySelectors"
import { getSongs } from "@redux/categories/CategoryActions"
import { useDispatch, useSelector } from "react-redux"
import SoundPlayer from "react-native-sound-player"
import Sound from "react-native-sound"
Sound.setCategory("Playback", true)
import Video from "react-native-video"
import { useLanguageHelper } from "@helpers/LanguageHelper"
import { translateMusicName } from "@helpers/UtilsHelper"
interface Props {
  onBackPress: () => void
  selectedCategory: any
  selectedSong: any
  lastPlayingAudio: any
  setLastPlayingAudio: (p: any) => void
  setSelectedSong: (p: any) => void
  playSong: (s: any) => void
  pauseSong: () => void
  playing: boolean
  currentSong: any
  setCurrentSong: (s: any) => void
}

const Songs = ({
  onBackPress,
  selectedCategory,
  selectedSong,
  lastPlayingAudio,
  setLastPlayingAudio,
  setSelectedSong,
  playSong,
  pauseSong,
  currentSong,
  setCurrentSong,
}: Props) => {
  const [searchText, setSearchText] = useState("")
  const dispatch = useDispatch()
  const songsLoading = useSelector(categoriesSelectors.songsLoading)
  const songsList = useSelector(categoriesSelectors.songsList)
  const [list, setList] = useState([])
  const [isPlaying, setIsPlaying] = useState(false)
  const [soundObject, setSoundObject] = useState()
  const refSong = useRef(Video)
  const { translation } = useLanguageHelper()

  useEffect(() => {
    if (selectedCategory?.music_sub_category_id) {
      dispatch(getSongs({ music_sub_category_id: selectedCategory?.music_sub_category_id }))
    }
    return () => {
      // SoundPlayer.pause()
      // soundObject?.pause()
      refSong?.current?.pause()
      setIsPlaying(false)
    }
  }, [])
  useEffect(() => {
    filterList(searchText)
  }, [songsList])

  const filterList = (searchText) => {
    if (searchText.length == 0) {
      setList(songsList)
    } else {
      let filteredList = songsList.filter((i) =>
        i.title
          .toLowerCase()
          .includes(
            searchText.toLowerCase() || i.artist.toLowerCase().includes(searchText.toLowerCase()),
          ),
      )
      setList(filteredList)
    }
  }

  const handlePlayPause = (item) => {
    const callback = (error, sound) => {
      console.log("sound ", sound)
      if (error) {
        console.log("song playing error ", error)
        return
      }
      sound.setCurrentTime(item?.start_time)
      sound.setVolume(1)
      sound.play()
      setSoundObject(sound)
    }
    if (currentSong !== item) {
      setCurrentSong(item)
      setIsPlaying(true)

      // let sound = new Sound(item?.url, (error) => callback(error, sound))
      // refSong?.current?.seek(item?.start_time)

      // SoundPlayer.pause()
      // SoundPlayer.playUrl(item?.url)
      // SoundPlayer.seek(item?.start_time)
    } else {
      if (isPlaying == false) {
        setIsPlaying(true)
        // SoundPlayer.play()
        // refSong?.current?.play()
        // if (soundObject !== null && soundObject !== undefined) {
        //   soundObject?.play()

        // } else {
        //   let sound = new Sound(item?.url, null, (error) => callback(error, sound))
        // }
      } else {
        setIsPlaying(false)
        // SoundPlayer.pause()
        // soundObject?.pause()
        // refSong?.current?.pause()
      }
    }
  }

  return (
    <View style={{ flex: 1 }}>
      <TouchableOpacity
        style={styles.backButton}
        onPress={() => {
          onBackPress()
          setSearchText("")
          setCurrentSong("")
          setIsPlaying(false)
          // SoundPlayer.pause()
          // soundObject?.pause()
          // refSong?.current?.pause()
        }}
      >
        <CachedImage source={require("@assets/images/back_primary.png")} style={styles.backImage} />
        <Label16 style={styles.backText}>{translation("GENERAL.BACK")}</Label16>
      </TouchableOpacity>
      <MusicSearchInput
        text={searchText}
        onChangeText={(text) => {
          setSearchText(text)
          filterList(text)
        }}
        onSubmitText={() => {
          filterList(searchText)
        }}
      />

      <CachedBackgroundImage
        source={{
          uri: selectedCategory?.image,
        }}
        style={styles.categoryBackground}
        imageStyle={styles.imageStyle}
      >
        <Label25Bold style={styles.name}>{translateMusicName(selectedCategory?.name)}</Label25Bold>
      </CachedBackgroundImage>
      <ScrollView
        style={{ flex: 1 }}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.contentContainerStyle}
      >
        {songsLoading == false &&
          list.map((song, index) => (
            <SongItem
              item={song}
              key={index}
              selectedSong={selectedSong}
              lastPlayingAudio={lastPlayingAudio}
              setLastPlayingAudio={setLastPlayingAudio}
              setSelectedSong={(s) => {
                setSelectedSong(s)
                setIsPlaying(false)
                // soundObject?.pause()
                // refSong?.current?.pause()

                // SoundPlayer.pause()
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
      <Loading visible={songsLoading} />
      {currentSong?.url && (
        <Video
          ignoreSilentSwitch="ignore"
          ref={refSong}
          source={{ uri: currentSong?.url }}
          audioOnly={true}
          style={{ width: 0, height: 0 }}
          controls={false}
          disableFocus={false}
          paused={isPlaying == false}
          repeat={true}
          volume={1}
          onLoad={() => {
            refSong?.current?.seek(currentSong?.start_time)
          }}
          onError={(e) => console.log("error ", e)}
        />
      )}
    </View>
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
  backText: { color: Theme.custom.white, marginLeft: 7, textTransform: "uppercase" },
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

export default Songs
