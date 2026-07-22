import React, { useState } from "react"
import Header from "./components/Header"
import {
  SafeAreaa,
  AppStatuBar,
  List,
  CachedBackgroundImage,
  Label20Bold,
  Label13Bold,
  Label12Bold,
  CachedImage,
} from "@components"
import Theme from "@styles/Theme"
import { TouchableOpacity, View, Dimensions, StyleSheet } from "react-native"
const { width } = Dimensions.get("window")
import { PlayButton } from "@components/PlayButton"
import FilterModal from "./components/FilterModal"
import { useSelector } from "react-redux"
import { UserSelector } from "@redux/user/UserSelector"
export const FinderSuggestions = () => {
  const [data, setData] = useState([1, 2, 3, 4, 5, 6, 7])
  const IMAGE = "https://www.traveldailymedia.com/assets/2020/01/nepal.jpg"
  const [showFilter, setShowFilter] = useState(false)
  const language = useSelector(UserSelector.userLanguage)

  return (
    <SafeAreaa style={styles.safe} edges={["right", "top", "left"]}>
      <AppStatuBar />
      {showFilter && (
        <FilterModal modalVisible={showFilter} setModalVisible={(v) => setShowFilter(v)} />
      )}
      <Header
        title={"ONE STEP CLOSER"}
        showFilterIcon={true}
        onPressFilterIcon={() => {
          setShowFilter(true)
        }}
      />
      <List
        data={data}
        keyExtractor={(item, index) => index?.toString()}
        style={{}}
        KeyboardShouldPersistTaps={"always"}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingVertical: 10 }}
        renderItem={({ item }) => (
          <TouchableOpacity style={styles.button} activeOpacity={0.7}>
            <View style={styles.rowContainer}>
              <View style={styles.leftContainer}>
                <CachedBackgroundImage
                  source={{ uri: IMAGE }}
                  style={styles.itemImage}
                  imageStyle={{ borderRadius: 14 }}
                >
                  <PlayButton onPress={() => {}} style={styles.playButton} size={8} />
                  <View style={styles.itemTextContainer}>
                    <Label20Bold style={styles.itemTitle} numberOfLines={1}>
                      Indonsesia
                    </Label20Bold>
                  </View>
                </CachedBackgroundImage>
              </View>

              <View style={styles.exploreAndSaveDetailView}>
                <View style={styles.detailLeftView}>
                  <CachedImage
                    source={
                      language == "es"
                        ? require("@assets/images/hotels_ES.png")
                        : require("@assets/images/hotels_EN.png")
                    }
                    style={styles.hotelImage}
                  />
                  <View style={styles.detailView}>
                    <Label13Bold style={styles.detailText}>49€/night</Label13Bold>
                    <Label12Bold style={styles.detailText}>average</Label12Bold>
                  </View>
                </View>
                <View style={styles.detailRightView}>
                  <CachedImage
                    source={
                      language == "es"
                        ? require("@assets/images/flights_ES.png")
                        : require("@assets/images/flights_EN.png")
                    }
                    style={styles.hotelImage}
                  />
                  <View style={styles.detailView}>
                    <Label12Bold style={styles.detailText}>From</Label12Bold>
                    <Label13Bold style={styles.detailText}>MAD</Label13Bold>
                  </View>
                </View>
              </View>
            </View>
          </TouchableOpacity>
        )}
      />
    </SafeAreaa>
  )
}

const styles = StyleSheet.create({
  itemTextContainer: {
    backgroundColor: "rgba(53, 50, 50, 0.5)",
    justifyContent: "center",
    alignItems: "center",
    paddingVertical: 5,
    paddingHorizontal: 7,
    position: "absolute",
    bottom: 0,
    left: 0,
    right: 0,
    minHeight: 50,
    borderBottomRightRadius: 20,
    borderBottomLeftRadius: 20,
  },
  itemTitle: {
    color: Theme.custom.white,
    maxWidth: "95%",
  },
  safe: { backgroundColor: Theme.custom.white, flex: 1 },
  button: { marginVertical: 10, marginHorizontal: 12, borderRadius: 14 },
  rowContainer: {
    backgroundColor: Theme.custom.black,
    flexDirection: "row",
    overflow: "hidden",
    paddingVertical: 12,
    borderRadius: 14,
  },
  leftContainer: {
    flex: 1,
    alignItems: "center",
    overflow: "hidden",
    paddingLeft: 3,
  },
  itemImage: {
    width: width / 2 - 30,
    height: 175,
    justifyContent: "flex-end",
    overflow: "hidden",
  },
  playButton: {
    width: 20,
    height: 20,
    position: "absolute",
    left: 5,
    top: 10,
    paddingLeft: 2,
  },
  exploreAndSaveDetailView: {
    flex: 1,
    justifyContent: "center",
    paddingLeft: 5,
  },
  detailLeftView: {
    width: "80%",
    height: 50,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-start",
    backgroundColor: "rgba(177, 255, 243, 0.52)",
    borderRadius: 25,
    marginBottom: 22,
  },
  detailRightView: {
    width: "80%",
    height: 50,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-start",
    backgroundColor: "rgba(177, 255, 243, 0.52)",
    borderRadius: 25,
  },
  hotelImage: {
    width: 50,
    height: 55,
    borderRadius: 25,
    marginTop: 0.5,
  },
  detailView: { flex: 1, paddingRight: "10%", paddingTop: 10 },
  detailText: { color: Theme.custom.white, textAlign: "center" },
})
