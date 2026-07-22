import React from "react"
import { View, StyleSheet } from "react-native"
import { CachedImage, Label12 } from "@components"
import MultiSlider from "@ptomasroos/react-native-multi-slider"
// import { Slider } from "@miblanchard/react-native-slider"
import VerticalSlider from "rn-vertical-slider"
import { isIos } from "@helpers/UtilsHelper"

interface Props {
  videoVolume: number
  setVideoVolume: (v: number) => void
  songVolume: number
  setSongVolume: (v: number) => void
}

const VolumeSliders = ({ videoVolume, setVideoVolume, songVolume, setSongVolume }: Props) => {
  console.log(videoVolume)
  return (
    <View style={styles.container}>
      <View style={styles.leftContainer}>
        {isIos() ? (
          <MultiSlider
            values={[videoVolume * 100]}
            onValuesChange={(value) => {
              setVideoVolume(value / 100)
            }}
            customMarker={() => {
              return (
                <CachedImage
                  style={styles.thumbImageStyle}
                  source={require("@assets/images/sliderThumb.png")}
                />
              )
            }}
            trackStyle={styles.trackStyle}
            selectedStyle={styles.selectedStyle}
            markerContainerStyle={styles.markerContainerStyle}
            containerStyle={styles.containerStyle}
            min={0}
            max={100}
            step={10}
            vertical={true}
            sliderLength={118}
          />
        ) : (
          <VerticalSlider
            value={videoVolume * 100}
            disabled={false}
            min={0}
            max={100}
            onChange={(value: number) => {
              setVideoVolume(value / 100)
            }}
            width={20}
            height={118}
            step={1}
            borderRadius={10}
            maximumTrackTintColor={"white"}
            minimumTrackTintColor={"#00F3CD"}
          />
        )}
        <Label12 style={styles.title}>{`Audio\nVideo`}</Label12>
      </View>
      <View style={styles.rightContainer}>
        {isIos() ? (
          <MultiSlider
            // isMarkersSeparated={true}
            values={[songVolume * 100]}
            onValuesChange={(value) => {
              setSongVolume(value / 100)
            }}
            customMarker={(e) => {
              return (
                <CachedImage
                  style={styles.thumbImageStyle}
                  source={require("@assets/images/sliderThumb.png")}
                />
              )
            }}
            trackStyle={styles.trackStyle}
            selectedStyle={styles.selectedStyle}
            markerContainerStyle={styles.markerContainerStyle}
            containerStyle={styles.containerStyle}
            min={0}
            max={100}
            step={10}
            vertical={true}
            sliderLength={118}
          />
        ) : (
          <VerticalSlider
            value={songVolume * 100}
            disabled={false}
            min={0}
            max={100}
            onChange={(value: number) => {
              setSongVolume(value / 100)
            }}
            width={20}
            height={118}
            step={1}
            borderRadius={10}
            maximumTrackTintColor={"white"}
            minimumTrackTintColor={"#00F3CD"}
          />
        )}

        <Label12 style={styles.title}>{`Song`}</Label12>
      </View>
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    alignSelf: "center",
    marginTop: 40,
    alignItems: "center",
    justifyContent: "center",
    // zIndex: 100,
    height: 200,
    marginLeft: isIos() ? 0 : 20,
  },
  leftContainer: {
    width: 40,
    height: "100%",
    marginRight: 15,
  },
  thumbImageStyle: { width: 45, height: 45, transform: [{ rotate: "90deg" }] },
  trackStyle: {
    backgroundColor: "rgba(255, 255, 255, 0.62)",
    height: 17,
    borderRadius: 20,
  },
  selectedStyle: { backgroundColor: "#00F3CD", height: 17, borderRadius: 20 },
  markerContainerStyle: {
    marginTop: 7.5,
  },
  containerStyle: { height: 118, marginTop: 70 },
  rightContainer: { width: 40, height: "100%", marginLeft: 15 },
  title: {
    color: "white",
    alignSelf: isIos() ? "center" : "flex-start",
    marginTop: isIos() ? -20 : 10,
  },
})

export default VolumeSliders
