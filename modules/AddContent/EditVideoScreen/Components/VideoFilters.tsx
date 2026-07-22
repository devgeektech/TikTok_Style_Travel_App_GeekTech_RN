import { List, Label12Bold, CachedImage } from "@components"
import Theme from "@styles/Theme"
import React from "react"
import { View, TouchableOpacity, StyleSheet, Platform } from "react-native"
import Video from "react-native-video"
import { VIDEO_FILTERS, getAndroidFilterImage } from "@helpers/constant"

interface Props {
  onFilterSelect: (filter: string) => void
  post: any
  filter: string
}

const VideoFilters = ({ onFilterSelect, post, filter }: Props) => {
  const renderSeparator = () => {
    return <View style={{ height: "100%", width: 14 }}></View>
  }
  return (
    <View style={{ marginTop: 8 }}>
      <List
        keyboardShouldPersistTaps="handled"
        horizontal={true}
        showsHorizontalScrollIndicator={false}
        keyExtractor={(item, index) => `${index}`}
        data={VIDEO_FILTERS}
        renderItem={({ item }) => (
          <TouchableOpacity
            onPress={() => {
              onFilterSelect(item.filterName)
            }}
          >
            <Label12Bold
              style={{ color: Theme.custom.white, textAlign: "center", marginBottom: 8 }}
            >
              {item.name}
            </Label12Bold>
            <View style={item.filterName == filter ? styles.selectedFilter : {}}>
              {item.filterName == filter && (
                <View style={styles.checkView}>
                  <CachedImage
                    source={require("@assets/images/goingWith/yellow_check.png")}
                    style={{ zIndex: 7, width: 31, height: 23 }}
                  />
                </View>
              )}
              {Platform.OS == "ios" ? (
                <Video
                  ignoreSilentSwitch="ignore"
                  filterEnabled={true}
                  filter={item.filterName}
                  source={{ uri: post?.file?.uri }}
                  style={[
                    { width: 72, height: 58 },
                    item.filterName == filter && { borderRadius: 4 },
                  ]}
                  controls={false}
                  disableFocus={false}
                  paused={true}
                  muted={true}
                  resizeMode={"cover"}
                />
              ) : (
                <CachedImage
                  style={[
                    { width: 72, height: 58 },
                    item.filterName == filter && { borderRadius: 4 },
                  ]}
                  source={getAndroidFilterImage(item.name)}
                />
              )}
            </View>
          </TouchableOpacity>
        )}
        ItemSeparatorComponent={renderSeparator}
      />
    </View>
  )
}
const styles = StyleSheet.create({
  selectedFilter: { borderRadius: 8, borderWidth: 2.5, borderColor: Theme.custom.white },
  checkView: {
    position: "absolute",
    left: 0,
    bottom: 0,
    top: 0,
    right: 0,
    zIndex: 1,
    justifyContent: "center",
    alignItems: "center",
    overflow: "hidden",
  },
})

export default VideoFilters
