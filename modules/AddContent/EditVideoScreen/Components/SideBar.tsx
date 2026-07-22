import Theme from "@styles/Theme"
import React from "react"
import { View, StyleSheet } from "react-native"
import SideBarButton from "@components/SideBarButton"
import { useLanguageHelper } from "@helpers/LanguageHelper"

const music = require("@assets/images/music.png")
const musicSelected = require("@assets/images/musicSelected.png")
const trimmer = require("@assets/images/trimmer.png")
const trimmerSelected = require("@assets/images/trimmerSelected.png")
const filter = require("@assets/images/videoFilters.png")
const filterSelected = require("@assets/images/videoFiltersSelected.png")

interface IAffectSelection {
  isMusic: boolean
  isTimer: boolean
  isFilter: boolean
}
interface SideBar {
  selectedAffect: IAffectSelection
  onPress: (effect: IAffectSelection) => void
}

const SideBar = ({ selectedAffect, onPress }) => {
  const { isMusic, isTimer, isFilter } = selectedAffect
  const { translation } = useLanguageHelper()

  return (
    <View style={styles.sideBarContent}>
      <View style={styles.sideBarView}>
        <SideBarButton
          source={isMusic == true ? musicSelected : music}
          onPress={() => {
            onPress({ isTimer: false, isMusic: true, isFilter: false })
          }}
          title={translation("EDITCONTENT.MUSIC")}
          titleStyle={isMusic == true ? styles.selectedTitleStyle : styles.titleStyle}
          containerStyle={styles.sideButtonContainerStyles}
        />
        <SideBarButton
          source={isTimer == true ? trimmerSelected : trimmer}
          onPress={() => {
            onPress({ isTimer: true, isMusic: false, isFilter: false })
          }}
          title={translation("EDITCONTENT.TRIM")}
          titleStyle={isTimer == true ? styles.selectedTitleStyle : styles.titleStyle}
          containerStyle={styles.sideButtonContainerStyles}
        />
        <SideBarButton
          source={isFilter == true ? filterSelected : filter}
          onPress={() => {
            onPress({ isTimer: false, isMusic: false, isFilter: true })
          }}
          title={translation("EDITCONTENT.FILTERS")}
          titleStyle={isFilter == true ? styles.selectedTitleStyle : styles.titleStyle}
          containerStyle={styles.sideButtonContainerStyles}
        />
      </View>
    </View>
  )
}

const styles = StyleSheet.create({
  sideBarContent: {
    height: 200,
    flexDirection: "row",
    marginBottom: 150,
    flex: 1,
    paddingBottom: 80,
    justifyContent: "flex-end",
  },

  sideBarView: {
    alignItems: "center",
    justifyContent: "flex-end",
    height: "100%",
    marginRight: 13,
  },
  sideButtonContainerStyles: { marginTop: 15 },
  titleStyle: { color: Theme.custom.white },
  selectedTitleStyle: { color: Theme.brand.primary },
})

export default SideBar
