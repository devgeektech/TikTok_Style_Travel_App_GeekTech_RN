import Theme from "@styles/Theme"
import React, { useEffect, useState } from "react"
import { View, ScrollView, Platform } from "react-native"
import { useDispatch, useSelector } from "react-redux"
import Header from "./components/Header"
import { FinderStyles as styles } from "@styles/FinderStyles"
import Headline from "./components/Headline"
import { AppStatuBar } from "@components/AppStatusBar"
import Button from "@modules/FinderScreen/components/Button"
import Dots from "./components/Dots"
import NavigationService from "@navigation/NavigationService"
import { spotProfileSelector } from "@redux/spotProfile/SpotProfileSlector"
import { getContinents } from "@redux/spotProfile/SpotProfileActions"
import AirportItem from "./components/AirportItem"
import { UserSelector } from "@redux/user/UserSelector"
import { settingsStyles } from "@styles/Settings"
import { SearchableInputOverlay } from "@components/SearchInputOverlay"
import { SafeAreaa } from "@components"
import OverlaySpinner from "react-native-loading-spinner-overlay"

const FinderAirports = () => {
  const dispatch = useDispatch()
  const continentsLoading = useSelector(spotProfileSelector.continentsLoading)
  const continentsList = useSelector(spotProfileSelector.continentsList)
  const [surpriseMe, setSurpriseMe] = useState(false)
  const [continents, setContinents] = useState([])
  const currentUser = useSelector(UserSelector.currentUser)
  const [airPort, setAirPort] = useState(currentUser?.airport)

  console.log("currentUser ", currentUser)
  useEffect(() => {
    dispatch(getContinents())
    setAirPort(currentUser?.airport)
  }, [])

  return (
    <SafeAreaa
      style={{ backgroundColor: Theme.custom.white, flex: 1 }}
      edges={["right", "top", "left"]}
    >
      <AppStatuBar />
      <Header title={"READY TO INSPIRE YOU"} />
      <ScrollView style={styles.scrollContainer} showsVerticalScrollIndicator={false}>
        <Headline text1={"What is your reference airport?"} />
        <View style={styles.inputView}>
          <SearchableInputOverlay
            onSelectItem={(text) => {
              setAirPort(text)
            }}
            isOtherFocued={false}
            inputStyle={Platform.OS === "ios" ? styles.input : styles.iosInput}
            inputContainerStyle={styles.inputContainer}
            overLayStyle={settingsStyles.overlay}
            initialValue={currentUser?.airport}
            image={require("@assets/images/plane.png")}
          />
        </View>
        <Headline text1={"How far do you want to go?"} text2={"(multi-choice)"} />
        {continentsList.length > 0 && (
          <View style={styles.continents}>
            {surpriseMe && <View style={styles.disabledView} />}
            {continentsList?.map((cat, key) => {
              return (
                <AirportItem
                  item={cat}
                  onPress={(item) => {
                    if (continents.includes(item?.continent_id)) {
                      console.log("clicked item ", item)
                      let filteredCategories = continents.filter(
                        (cId) => cId !== item?.continent_id,
                      )
                      setContinents([...filteredCategories])
                    } else {
                      setContinents([...continents, item?.continent_id])
                    }
                  }}
                  key={cat?.category_id}
                  selected={continents.includes(cat?.continent_id)}
                />
              )
            })}
          </View>
        )}
        {continentsList.length > 0 && (
          <View style={styles.fkContainer}>
            <AirportItem
              sp={true}
              title={`I don’t give a f*ck`}
              onPress={() => {
                if (surpriseMe) {
                  setSurpriseMe(false)
                } else {
                  setContinents([])
                  setSurpriseMe(true)
                }
              }}
              selected={surpriseMe}
            />
          </View>
        )}
        {continentsList.length > 0 && (
          <Button
            selected={surpriseMe || continents.length > 0}
            onPress={() => {
              NavigationService.navigate("FinderDatesScreen")
            }}
            disabled={surpriseMe == false && continents.length == 0}
            text={"NEXT"}
          />
        )}
      </ScrollView>
      <View>
        <Dots activeIndex={1} />
      </View>
      <OverlaySpinner color={Theme.ui.appSecondaryColor} visible={continentsLoading} />
    </SafeAreaa>
  )
}

export default FinderAirports
