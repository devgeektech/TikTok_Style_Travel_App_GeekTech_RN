import React, { useState, useEffect } from "react"

import { Label16 } from "@components"
import { View, ScrollView, TouchableOpacity, StyleSheet } from "react-native"
import Theme from "@styles/Theme"
import { useDispatch, useSelector } from "react-redux"
import { categoriesSelectors } from "@redux/categories/CategorySelectors"
import MusicCategory from "./MusicCategory"
import MusicSearchInput from "./MusicSearchInput"
import SearchedSongs from "./SearchedSongs"
import { useLanguageHelper } from "@helpers/LanguageHelper"

interface Props {
  onCancelPress: () => void
  onPress: (cat: any) => void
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

const MusicCategories = ({
  onCancelPress,
  onPress,
  selectedSong,
  lastPlayingAudio,
  setLastPlayingAudio,
  setSelectedSong,
  playSong,
  pauseSong,
  currentSong,
  setCurrentSong,
  playing,
}: Props) => {
  const [searchText, setSearchText] = useState("")
  const loading = useSelector(categoriesSelectors.musicCategoryLoading)
  const musicCategoryList = useSelector(categoriesSelectors.musicCategoryList)
  const allSongs = useSelector(categoriesSelectors.allSongs)
  const dispatch = useDispatch()
  const [list, setList] = useState([])
  const [searchedSongs, setSearchedSongs] = useState([])
  const { translation } = useLanguageHelper()

  useEffect(() => {
    filterList()
  }, [searchText, allSongs])
  const filterList = () => {
    if (searchText.length >= 3) {
      let filteredSongs = allSongs.filter((s) =>
        s.title.toLowerCase().includes(searchText.toLowerCase()),
      )
      setSearchedSongs(filteredSongs)
    }
  }

  return (
    <View style={{ flex: 1 }}>
      <TouchableOpacity
        style={styles.button}
        onPress={() => {
          onCancelPress()
          setSearchText("")
        }}
      >
        <Label16 style={styles.cancelText}>{translation("GENERAL.CANCEL")}</Label16>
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
      <ScrollView style={{ flex: 1 }} showsVerticalScrollIndicator={false}>
        {searchText.length == 0 &&
          musicCategoryList?.map((cat, index) => (
            <MusicCategory item={cat} key={index} onPress={onPress} />
          ))}
        {searchText.length > 0 && (
          <SearchedSongs
            data={searchedSongs}
            selectedSong={selectedSong}
            lastPlayingAudio={lastPlayingAudio}
            setLastPlayingAudio={setLastPlayingAudio}
            setSelectedSong={setSelectedSong}
            playSong={playSong}
            pauseSong={pauseSong}
            playing={playing}
            currentSong={currentSong}
            setCurrentSong={setCurrentSong}
          />
        )}
      </ScrollView>
    </View>
  )
}
const styles = StyleSheet.create({
  button: {
    justifyContent: "center",
    alignItems: "center",
    marginTop: 24,
    marginLeft: 19,
    alignSelf: "flex-start",
  },
  cancelText: { color: Theme.custom.white, textTransform: "uppercase" },
})

export default MusicCategories
