import React, { FC, forwardRef, useState } from "react"
import RBSheet from "react-native-raw-bottom-sheet"
import {} from "@components/Text"
import { StyleSheet, Dimensions } from "react-native"
import OverlaySpinner from "react-native-loading-spinner-overlay"
import Theme from "@styles/Theme"
import { useDispatch, useSelector } from "react-redux"
import { categoriesSelectors } from "@redux/categories/CategorySelectors"
import Songs from "./Songs"
import MusicCategories from "./MusicCategories"
import SearchedSongs from "./SearchedSongs"
interface ReportSheetProps {
  onBackPress: () => void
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

const MusicSheet: FC<ReportSheetProps> = forwardRef(
  (
    {
      onBackPress,
      selectedSong,
      lastPlayingAudio,
      setLastPlayingAudio,
      setSelectedSong,
      playSong,
      pauseSong,
      playing,
      currentSong,
      setCurrentSong,
    },
    ref,
  ) => {
    const loading = useSelector(categoriesSelectors.musicCategoryLoading)
    const [currentPage, setCurrentPage] = useState("categories")
    const [selectedCategory, setSelectedCategory] = useState(null)
    const dispatch = useDispatch()

    return (
      <RBSheet
        ref={ref}
        closeOnDragDown={false}
        closeOnPressMask={false}
        customStyles={{
          wrapper: styles.wrapper,
          draggableIcon: { ...styles.draggableIcon, ...styles.reportDashIcon },
          container: { ...styles.sheet, height: "80%" },
        }}
        animationType={"slide"}
      >
        {currentPage == "categories" && (
          <MusicCategories
            onCancelPress={() => {
              onBackPress()
            }}
            onPress={(cat) => {
              setSelectedCategory(cat)
              setCurrentPage("songs")
            }}
            selectedCategory={selectedCategory}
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
        {currentPage == "songs" && selectedCategory !== null && (
          <Songs
            onBackPress={() => {
              setCurrentPage("categories")
            }}
            selectedCategory={selectedCategory}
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
        <OverlaySpinner color={Theme.ui.appSecondaryColor} visible={loading} />
      </RBSheet>
    )
  },
)

const styles = StyleSheet.create({
  wrapper: {
    backgroundColor: Theme.ui.transparentColor,
  },
  sheet: { backgroundColor: "#113852", borderRadius: 15 },
  reportSheet: { backgroundColor: Theme.ui.inputBackground, borderRadius: 36 },
  navBar: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginTop: 20,
  },
  leftContainer: {
    flex: 1,
    flexDirection: "row",
    justifyContent: "flex-start",
  },
  rightContainer: {
    flex: 1,
    flexDirection: "row",
    justifyContent: "flex-end",
    alignItems: "center",
    paddingRight: 16,
  },
  centerContainer: {
    flexDirection: "row",
    justifyContent: "center",
    paddingLeft: 15,
  },
  sheetTitle: {
    color: Theme.custom.black,
    alignSelf: "center",
  },
  deleteButton: {
    borderColor: Theme.custom.delete,
    borderRadius: 10,
    borderWidth: 1,
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    width: 208,
    height: 50,
    marginTop: 22,
    alignSelf: "center",
  },
  deleteVideoText: { color: Theme.custom.delete, marginLeft: 10, fontWeight: "500" },
  redCircle: {
    width: 10,
    height: 10,
    borderRadius: 5,
    position: "absolute",
    backgroundColor: Theme.custom.delete,
    bottom: 2,
    right: 7,
  },
  likesSheetNav: {
    backgroundColor: Theme.custom.black,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    height: 33,
  },
  likesSheetTitle: {
    color: Theme.custom.white,
    alignSelf: "center",
  },
  likersListContentStyle: { paddingTop: 17, paddingBottom: 10 },
  likersListItem: {
    width: Dimensions.get("window").width - 40,
    height: 35,
    alignSelf: "center",
    marginBottom: 23,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  userImage: {
    width: 35,
    height: 35,
    borderRadius: 17.5,
  },
  userName: { marginHorizontal: 15, color: Theme.custom.iconColor },
  userImageContainer: { flexDirection: "row", alignItems: "center" },
  listContainer: { flex: 1 },
  shareButtonContainer: { marginTop: 17 },
  reportDashIcon: {
    marginTop: 23,
  },
  reportTitle: {
    marginTop: 19,
    alignSelf: "center",
    color: Theme.custom.black,
  },
  reportsOptions: {
    paddingHorizontal: 25,
    marginTop: 23,
  },
  reasonTitle: { color: Theme.custom.black },
  reportDescription: { color: Theme.custom.black, marginTop: 20, lineHeight: 15 },
  reportsOptionsContainer: { marginTop: 10 },
  closeReport: {
    width: 271,
    height: 35,
    borderRadius: 5,
    justifyContent: "center",
    alignItems: "center",
    borderWidth: 1,
    borderColor: Theme.custom.black,
    alignSelf: "center",
  },
  closeText: {
    color: Theme.custom.black,
  },
  playButtonView: {
    position: "absolute",
    top: 0,
    bottom: 0,
    left: 0,
    right: 0,
    justifyContent: "center",
    alignItems: "center",
    zIndex: 5,
  },
  playButton: {
    marginTop: -50,
  },
  locationButton: {
    marginHorizontal: 25,
    marginTop: 0,
  },
  draggableIcon: {
    backgroundColor: Theme.custom.lightGrey,
    width: 60,
    height: 4,
  },
})

export default MusicSheet
