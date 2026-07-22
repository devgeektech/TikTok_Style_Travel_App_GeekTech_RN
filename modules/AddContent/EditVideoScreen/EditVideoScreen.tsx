import { Body15, AppIcon, Loader, Label16Bold, Label12, CachedBackgroundImage } from "@components"
import { AddContentStyle } from "@styles/AddContentStyle"
import Theme from "@styles/Theme"
import React, { useState, useRef, useEffect, useCallback } from "react"
import { useSelector, useDispatch } from "react-redux"
import {
  View,
  TouchableOpacity,
  KeyboardAvoidingView,
  Platform,
  Dimensions,
  Alert,
} from "react-native"
import { CachedImage } from "@components"
import Video from "react-native-video"
import Trimbars from "@ptomasroos/react-native-multi-slider"
import { cancelFFmpegProcess, generateMultipleImage } from "@helpers/common"
import EditVideoHeader from "./Components/EditVideoHeader"
import fs from "react-native-fs"
import DescriptionInput from "./Components/DescriptionInput"
import { albumSelectors } from "@redux/albums/AlbumsSelectors"
import { addPostNewAlbum } from "@redux/albums/AlbumsActions"
import VideoFilters from "./Components/VideoFilters"
import SideBar from "./Components/SideBar"
import { useKeyboardStatus } from "@hooks/useKeyboardStatus"
import MusicSheet from "./Components/MusicSheet"
import Sound from "react-native-sound"
Sound.setCategory("Playback", true)
import OverlaySpinner from "react-native-loading-spinner-overlay"
import { setSongsLoading } from "@redux/categories/CategoryActions"
import { Slider } from "@miblanchard/react-native-slider"
import { useLanguageHelper } from "@helpers/LanguageHelper"
import { UserSelector } from "@redux/user/UserSelector"
const { width, height } = Dimensions.get("window")
interface IAffectSelection {
  isMusic: boolean
  isTimer: boolean
  isFilter: boolean
}

const minMax = { min: 0, max: 5 }

const EditVideoScreen = (props) => {
  const { min, max } = minMax
  const [pause, setPause] = useState(false)
  const [lastUpdate, setLastUpdate] = useState(0)
  const [lastUpdateSong, setLastUpdateSong] = useState(0)
  const [trimValues, setTrimValues] = useState([0, 0])
  const [songTrimValues, setSongTrimValues] = useState([0, 0])
  const [isTrimbarSelected, setTrimbarSelected] = useState(false)
  const [selectedAffect, setSelectedAffect] = useState<IAffectSelection>({
    isFilter: false,
    isMusic: false,
    isTimer: true,
  })
  const [isTrimming, setIsTrimming] = useState(false)
  const [isGettingThumbnails, setIsGettingThumbnails] = useState(false)
  const [trimBarFiles, setTrimbarFiles] = useState<Array<string>>([])
  const [progress, setProgress] = useState(0)
  const [songProgress, setSongProgress] = useState(0)
  const [videoDuration, setVideoDuration] = useState(0)
  const [songDuration, setSongDuration] = useState(0)
  const intervalRef = useRef()
  const { route = {} } = props
  const { post = {} } = route?.params || {}
  const [mute, setMute] = useState(post.mute)
  const [filter, setFilter] = useState("")
  const newAlbum = useSelector(albumSelectors.newAlbum)
  const isOpen = useKeyboardStatus()
  const musicSheet = useRef()
  const language = useSelector(UserSelector.userLanguage)

  const [selectedSong, setSelectedSong] = useState()
  const [songVolume, setSongVolume] = useState(1)
  const [songPlaying, setSongPlaying] = useState(true)
  const [sound, setSound] = useState()
  const [soundIsReady, setSoundIsReady] = useState(false)
  const [lastPlayingAudio, setLastPlayingAudio] = useState()
  const [videoVolume, setVideoVolume] = useState(1.0)
  const [songLoading, setSongLoading] = useState(false)
  const [songTotalTime, setSongTotalTime] = useState(0)
  const [songMin, setSongMin] = useState(0)
  const [songMax, setSongMax] = useState(5)
  const [test, setTest] = useState(0)
  const [songPause, setSongPause] = useState(false)
  const [songTrimValue, setSongTrimValue] = useState(0)
  const [currentSong, setCurrentSong] = useState()
  const [musicTrimBarWidth, setMusicTrimBarWidth] = useState(0)
  const [focusInput, setFocusInput] = useState(false)

  // const [video, setVideo] = useState<IFileType>()

  const dispatch = useDispatch()
  var timerId
  const ref = useRef(Video)
  const refSong = useRef(Video)
  const [reSizeMode, setReSizeMode] = useState("cover")
  const { translation } = useLanguageHelper()

  useEffect(() => {
    if (!post) return
    const videoFile = post.file

    const videoLength = videoFile.duration / 1000
    minMax.max = videoLength

    setTrimValues([post.start, post.end])
    setFilter(post?.filter || "")
    //get multiple image for showing on bottom trim section
    getMultipleImages()
    handleSongInitialization()
  }, [post])

  const handleSongInitialization = () => {
    if (post?.songSelected == true) {
      console.log("POST", post)
      handleSongChange(post?.song, true)
      setSongVolume(post.song_volume)
      setVideoVolume(post.video_volume)
    }
  }
  const getMultipleImages = async () => {
    setIsGettingThumbnails(true)
    generateMultipleImage(post?.file, async (err, res) => {
      setIsGettingThumbnails(false)
      if (err) {
        return alert("Unable to get images")
      }

      const thumbnail1 = await fs.readFile(res[0], "base64")
      const thumbnail2 = await fs.readFile(res[1], "base64")
      const thumbnail3 = await fs.readFile(res[2], "base64")
      const thumbnail4 = await fs.readFile(res[3], "base64")
      const thumbnail5 = await fs.readFile(res[4], "base64")

      const _files = [thumbnail1, thumbnail2, thumbnail3, thumbnail4, thumbnail5]
      setTrimbarFiles(_files)
    })
  }
  useEffect(() => {
    handleMute()
  }, [songVolume, videoVolume])
  const onGoBack = () => {
    Alert.alert(``, translation("EDITCONTENT.ALERT"), [
      {
        text: translation("GENERAL.CANCEL"),
        onPress: () => console.log("Cancel Pressed"),
        style: "cancel",
      },
      {
        text: translation("GENERAL.LEAVE"),
        onPress: () => {
          pauseCurrentSong()
          cancelFFmpegProcess()
          props?.navigation?.goBack()
        },
        style: "destructive",
      },
    ])
  }

  const pauseCurrentSong = () => {
    setSongPause(true)
    setPause(true)
  }

  const onSave = () => {
    pauseCurrentSong()
    const content = newAlbum?.posts?.filter((p) => p?.file?.uri === post?.file?.uri)[0]

    if (!content) {
      return alert("Content was not found!")
    }

    const indexOf = newAlbum?.posts?.indexOf(content)
    const postModified = [...newAlbum?.posts]

    if (indexOf !== -1) {
      const _content = { ...content }

      _content.start = trimValues[0]
      _content.end = trimValues[1]
      _content.mute = mute
      _content.trimmed = true
      _content.filter = filter
      if (selectedSong !== null && selectedSong !== undefined) {
        _content.song = selectedSong
        _content.song_id = selectedSong?.song_id
        _content.video_volume = videoVolume
        _content.song_volume = songVolume
        _content.song_start_time = songTrimValues[0]
        _content.song_end_time = songTrimValues[1]
        _content.songSelected = true
      }

      postModified[indexOf] = _content

      dispatch(addPostNewAlbum(postModified))
      setSelectedAffect({
        isFilter: false,
        isMusic: false,
        isTimer: true,
      })
      cancelFFmpegProcess()
      props?.navigation?.goBack()
    }
  }

  const onMute = () => {
    if (mute == true) {
      setSongVolume(1)
      setVideoVolume(1)
      lastPlayingAudio?.setVolume(1)
      setMute(false)
    } else {
      setSongVolume(0)
      setVideoVolume(0)
      lastPlayingAudio?.setVolume(0)
      setMute(true)
    }
  }
  const handleMute = () => {
    if (songVolume == 0 && videoVolume == 0) {
      setMute(true)
    } else {
      setMute(false)
    }
  }

  const RenderTrimBarImages = () => {
    if (!trimBarFiles?.length) return <></>
    return (
      <View style={AddContentStyle.trimBarImageWrapper}>
        {isGettingThumbnails ? (
          <Loader style={{ height: 70, flex: 0.5, zIndex: 111 }} color="#fff" />
        ) : (
          trimBarFiles?.map((image, key) => {
            return (
              <CachedImage
                source={{ uri: `data:image/png;base64,${image}` }}
                key={key}
                style={AddContentStyle.trimbarImage}
                resizeMethod="scale"
                resizeMode="cover"
              />
            )
          })
        )}
      </View>
    )
  }

  const RenderCustomLeftMarker = () => (
    <View
      style={[
        AddContentStyle.trimmerButton,
        AddContentStyle.trimBtnLeftRadius,
        isTrimbarSelected
          ? AddContentStyle.trimbarBtnSelected
          : AddContentStyle.trimbarBtnUnSelected,
      ]}
    >
      <AppIcon
        icon={{
          name: "fa/angle-left",
          color: Theme.ui.backgroundWhite,
          size: 25,
        }}
      />
    </View>
  )

  const RenderCustomRightMarker = () => (
    <View
      style={[
        AddContentStyle.trimmerButton,
        isTrimbarSelected
          ? AddContentStyle.trimbarBtnSelected
          : AddContentStyle.trimbarBtnUnSelected,
      ]}
    >
      <AppIcon
        icon={{
          name: "fa/angle-right",
          color: Theme.ui.backgroundWhite,
          size: 25,
        }}
      />
    </View>
  )

  const handleSongChange = (song, forUpdate = false) => {
    setPause(true)
    setSongPause(true)
    setSongLoading(true)
    if (forUpdate == true) {
      setSelectedSong(post?.song)
      setSongProgress(post?.song_start_time)
      setSongTrimValues([post?.song_start_time, post?.song_end_time])
      setSongTrimValue(post?.song_start_time)
    }
    musicSheet?.current.close()
    setSelectedAffect({
      isFilter: false,
      isMusic: true,
      isTimer: false,
    })

    setSelectedSong(song)
    setSongProgress(song?.start_time)
    // setTimeout(() => {
    //   console.log("PERFECTION setTimeout Start time ", post?.songSelected == true),
    //     refSong?.current?.seek(
    //       post?.songSelected == true ? post?.song_start_time : selectedSong?.start_time,
    //     )
    // }, 300)
  }
  useEffect(() => {
    if (songProgress > 0) {
      if (songProgress >= songTrimValues[1]) {
        setSongProgress(songTrimValues[0])
        refSong?.current?.seek(songTrimValues[0])
      } else if (songProgress == songDuration) {
        // refSong?.current?.seek(songTrimValues[0])
        // refSong?.current?.seek(songDuration - videoDuration + 0.01)
        // setSongTrimValue(songDuration - videoDuration)
        // setSongProgress(songDuration - videoDuration)
      }
    }
  }, [songProgress])
  return (
    <View style={{ flex: 1, position: "relative", backgroundColor: "black" }}>
      {isTrimming || songLoading ? <Loader style={AddContentStyle.trimmingLoader} /> : <></>}
      <EditVideoHeader
        onSave={onSave}
        onMute={onMute}
        onGoBack={onGoBack}
        mute={mute}
        selectedAffect={selectedAffect}
        selectedSong={selectedSong}
        videoVolume={videoVolume}
        setVideoVolume={(v) => {
          setVideoVolume(v)
        }}
        setSongVolume={(v) => {
          setSongVolume(v)
          lastPlayingAudio?.setVolume(v)
        }}
        songVolume={songVolume}
      />
      <Video
        filterEnabled={true}
        filter={filter}
        ignoreSilentSwitch="ignore"
        ref={ref}
        source={{ uri: post?.file?.uri }}
        style={AddContentStyle.video}
        resizeMode={reSizeMode}
        controls={false}
        disableFocus={false}
        paused={pause}
        muted={mute}
        repeat={true}
        volume={videoVolume}
        onLoad={(response) => {
          setVideoDuration(response?.duration)
          const { width, height, orientation } = response.naturalSize
          if (
            (orientation == "landscape" && height < width) ||
            (orientation == "portrait" && width < height)
          ) {
            setReSizeMode("contain")
          }
        }}
        onProgress={(videoProgress) => {
          const { currentTime: currentProgress } = videoProgress || {}

          //Trick to just update each second, this improve the performance
          if (
            lastUpdate == 0 ||
            lastUpdate > currentProgress ||
            currentProgress - lastUpdate > 0.5
          ) {
            setLastUpdate(currentProgress)
            if (currentProgress < trimValues[0] || currentProgress > trimValues[1]) {
              setProgress(trimValues[0])
              ref.current.seek(trimValues[0] + 0.01)
            } else {
              setProgress(currentProgress)
            }
          }
        }}
      />

      {selectedSong?.url && (
        <Video
          ignoreSilentSwitch="ignore"
          ref={refSong}
          source={{ uri: selectedSong?.url }}
          audioOnly={true}
          style={{ width: 0, height: 0 }}
          resizeMode={reSizeMode}
          controls={false}
          disableFocus={false}
          paused={songPause}
          repeat={true}
          onLoadStart={() => {
            setSongsLoading(true)
          }}
          onBuffer={({ isBuffering = false }) => {
            setSongsLoading(isBuffering ? true : false)
            setPause(isBuffering ? true : false)
            setSongPause(isBuffering ? true : false)
          }}
          volume={songVolume}
          onLoad={(response) => {
            setSongDuration(response?.duration)
            setSongMin(0)
            setSongMax(response?.duration)

            if (songTrimValues[0] == 0 && songTrimValues[1] == 0) {
              setSongTrimValues([
                selectedSong?.start_time,
                selectedSong?.start_time + videoDuration,
              ])
            }

            refSong?.current?.seek(
              post?.songSelected == true ? post?.song_start_time : selectedSong?.start_time,
            )
            setSongTrimValue(
              post?.songSelected == true ? post?.song_start_time : selectedSong?.start_time,
            )
            setProgress(trimValues[0])
            ref.current.seek(trimValues[0] + 0.01)

            setSongLoading(false)
            setPause(false)
            setSongPause(false)
          }}
          onProgress={(songProgress) => {
            const { currentTime: currentProgress } = songProgress || {}
            setSongProgress(currentProgress)
          }}
        />
      )}
      {isOpen == false && (
        <SideBar
          selectedAffect={selectedAffect}
          onPress={(affect) => {
            if (affect?.isMusic == true) {
              if (selectedSong !== null && selectedSong !== undefined) {
                setSelectedAffect(affect)
              } else {
                setPause(true)
                musicSheet?.current.open()
              }
            } else {
              setSelectedAffect(affect)
            }
          }}
        />
      )}
      <KeyboardAvoidingView
        behavior={Platform.OS === "ios" ? "padding" : null}
        style={AddContentStyle.awareView}
      >
        {selectedAffect.isMusic == true && (
          <View style={AddContentStyle.videoControllerWrapper}>
            {selectedSong && (
              <TouchableOpacity
                style={AddContentStyle.rAndBButton}
                onPress={() => {
                  setSelectedSong(undefined)
                  setSongPause(true)
                  setPause(true)
                  musicSheet?.current.open()
                  setVideoVolume(1)
                }}
              >
                <CachedImage
                  style={AddContentStyle.rAndBImage}
                  source={
                    language == "es"
                      ? require("@assets/images/removeAndBack_ES.png")
                      : require("@assets/images/removeAndBack.png")
                  }
                />
              </TouchableOpacity>
            )}
            <View style={AddContentStyle.songThumbnailView}>
              <CachedImage
                style={AddContentStyle.songImage}
                source={{
                  uri: selectedSong?.image,
                }}
              />
              <TouchableOpacity
                onPress={() => {
                  if (songPause == false || pause == false) {
                    setSongPause(true)
                    setPause(true)
                  } else {
                    setPause(false)
                    setSongPause(false)
                  }
                }}
                style={AddContentStyle.playButton}
                activeOpacity={9}
              >
                <AppIcon
                  icon={{
                    name: songPlaying && !pause ? "fa/pause" : "fa/play",
                    color: Theme.ui.backgroundWhite,
                    size: 20,
                  }}
                />
              </TouchableOpacity>
              <View style={AddContentStyle.divider} />
              <View style={AddContentStyle.songTrimContainer}>
                <View
                  style={{
                    height: 51,
                    backgroundColor: "black",
                    marginHorizontal: 5,
                  }}
                >
                  <CachedBackgroundImage
                    source={require("@assets/images/bars.png")}
                    style={{ height: 51, width: "100%" }}
                  >
                    <View
                      style={{ position: "absolute", zIndex: 0, left: 0, right: 0, height: 51 }}
                    >
                      <Slider
                        minimumTrackTintColor={"transparent"}
                        maximumTrackTintColor={"transparent"}
                        trackStyle={{ height: 51, display: "none" }}
                        containerStyle={{
                          height: 51,
                        }}
                        minimumValue={songMin}
                        maximumValue={songMax}
                        value={songProgress}
                        renderThumbComponent={() => {
                          const percentageMusic = (trimValues[1] - trimValues[0]) / songMax
                          const widthBar = musicTrimBarWidth * percentageMusic
                          const percentageSong = songProgress / songMax
                          const marginLeft = -widthBar * percentageSong
                          return (
                            <View
                              style={{
                                height: 51,
                                width: 1.5,
                                backgroundColor: "white",
                                marginLeft,
                              }}
                            />
                          )
                        }}
                        disabled
                      />
                    </View>
                    <View
                      style={{ zIndex: 20, elevation: 3 }}
                      onLayout={(event) => {
                        var { width } = event.nativeEvent.layout
                        setMusicTrimBarWidth(width)
                      }}
                    >
                      <Slider
                        minimumTrackTintColor={"transparent"}
                        maximumTrackTintColor={"transparent"}
                        trackStyle={{ height: 51, display: "none" }}
                        containerStyle={{ height: 51 }}
                        minimumValue={songMin}
                        maximumValue={songMax}
                        trackClickable={false}
                        value={songTrimValue}
                        onValueChange={(v) => {
                          setSongTrimValue(v[0])
                        }}
                        renderThumbComponent={() => {
                          const percentageMusic = (trimValues[1] - trimValues[0]) / songMax
                          const widthBar = musicTrimBarWidth * percentageMusic
                          return (
                            <View
                              style={{
                                height: 51,
                                width: widthBar,
                                maxWidth: 60,
                                borderWidth: 1,
                                borderColor: "white",
                              }}
                            />
                          )
                        }}
                        onSlidingStart={() => {
                          setPause(true)
                          setSongPause(true)
                        }}
                        onSlidingComplete={() => {
                          if (songTrimValue == songDuration) {
                            setSongProgress(0)
                            refSong?.current?.seek(0)
                            setSongTrimValue(0)
                            setSongTrimValues([0, trimValues[1] - trimValues[0]])
                            ref.current.seek(trimValues[0] + 0.01)
                          } else {
                            setSongProgress(songTrimValue)
                            refSong?.current?.seek(songTrimValue)
                            setSongTrimValues([
                              songTrimValue,
                              songTrimValue + (trimValues[1] - trimValues[0]),
                            ])
                            ref.current.seek(trimValues[0] + 0.01)
                          }

                          setPause(false)
                          setSongPause(false)
                        }}
                      />
                    </View>
                  </CachedBackgroundImage>
                </View>
                <Label16Bold style={AddContentStyle.songName}>{selectedSong?.title}</Label16Bold>
                <Label12 style={AddContentStyle.songArtist}>{selectedSong?.artist}</Label12>
              </View>
            </View>
          </View>
        )}

        {selectedAffect.isTimer == true && (
          <View style={AddContentStyle.videoControllerWrapper}>
            <Body15 style={AddContentStyle.sixtySecondText}>
              {translation("EDITCONTENT.MAX60")}
            </Body15>
            <View style={{ flexDirection: "row" }}>
              <TouchableOpacity
                onPress={() => {
                  if (songPause == false || pause == false) {
                    setSongPause(true)
                    setPause(true)
                  } else {
                    setPause(false)
                    setSongPause(false)
                  }
                }}
                style={AddContentStyle.playButton}
                activeOpacity={9}
              >
                <AppIcon
                  icon={{
                    name: pause ? "fa/play" : "fa/pause",
                    color: Theme.ui.backgroundWhite,
                    size: 20,
                  }}
                />
              </TouchableOpacity>
              <View style={AddContentStyle.timmerWrapper}>
                <RenderTrimBarImages />
                <View style={{ position: "absolute", left: 10, zIndex: 10 }}>
                  <Trimbars
                    min={min}
                    max={max}
                    markerOffsetX={10}
                    values={[progress]}
                    customMarkerLeft={RenderCustomLeftMarker}
                    customMarkerRight={RenderCustomRightMarker}
                    markerStyle={AddContentStyle.markerSeekBarStyle}
                    trackStyle={{ display: "none" }}
                    step={0.0001}
                  />
                </View>
                <View style={{ zIndex: 20, elevation: 3 }}>
                  <Trimbars
                    min={min}
                    max={max}
                    values={trimValues}
                    containerStyle={AddContentStyle.trimbarContainer}
                    selectedStyle={
                      isTrimbarSelected
                        ? AddContentStyle.trimBarSelected
                        : AddContentStyle.trimBarUnselected
                    }
                    allowOverlap={false}
                    isMarkersSeparated
                    customMarkerLeft={RenderCustomLeftMarker}
                    customMarkerRight={RenderCustomRightMarker}
                    markerStyle={AddContentStyle.markerStyle}
                    trackStyle={AddContentStyle.trackerStyle}
                    onValuesChangeStart={() => {
                      setPause(true)
                      setTrimbarSelected(true)
                      setSongPause(true)
                    }}
                    onValuesChangeFinish={(values) => {
                      setTrimbarSelected(false)
                      setPause(true)
                      setSongPause(true)
                      if (ref.current) {
                        let diff = values[1] - values[0]
                        ref.current?.seek(values[0])
                        setProgress(values[0])
                        setSongTrimValues([songTrimValues[0], songTrimValues[0] + diff])
                        if (selectedSong) {
                          refSong?.current?.seek(songTrimValues[0])
                        }

                        // setSongProgress(songTrimValues[0])
                        setTrimValues(values)
                        setPause(false)
                        setSongPause(false)
                      }

                      // if (ref.current) {
                      //   if (values[0] !== trimValues[0]) {
                      //     ref.current?.seek(values[0])
                      //     setProgress(values[0])
                      //     lastPlayingAudio?.setCurrentTime(songTrimValues[0])
                      //     setSongProgress(songTrimValues[0])
                      //   } else {
                      //     ref.current?.seek(values[1])
                      //     setProgress(values[1])
                      //     lastPlayingAudio?.setCurrentTime(songTrimValues[0])
                      //     setSongProgress(songTrimValues[0])
                      //   }
                      // }
                    }}
                  />
                </View>
              </View>
            </View>
          </View>
        )}
        {selectedAffect.isFilter == true && (
          <View style={AddContentStyle.videoControllerWrapper}>
            <VideoFilters
              filter={filter}
              post={post}
              onFilterSelect={(filterName) => setFilter(filterName)}
            />
          </View>
        )}
        <MusicSheet
          ref={musicSheet}
          onBackPress={() => {
            musicSheet?.current.close()
            setPause(false)
            if (selectedSong) {
              setSelectedAffect({
                isFilter: false,
                isMusic: true,
                isTimer: false,
              })
            } else {
              setSelectedAffect({
                isFilter: false,
                isMusic: false,
                isTimer: true,
              })
            }
          }}
          selectedSong={selectedSong}
          lastPlayingAudio={lastPlayingAudio}
          setLastPlayingAudio={(a) => {}}
          setSelectedSong={(song) => {
            handleSongChange(song, false)
          }}
          playSong={() => {}}
          pauseSong={() => {}}
          playing={songPlaying}
          currentSong={currentSong}
          setCurrentSong={(song) => setCurrentSong(song)}
        />
      </KeyboardAvoidingView>
    </View>
  )
}

export default React.memo(EditVideoScreen)
