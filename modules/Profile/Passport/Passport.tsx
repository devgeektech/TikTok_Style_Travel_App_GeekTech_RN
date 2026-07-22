import React, { useState, useEffect } from "react"
import { SafeAreaa, CachedImage, Loader, AppIcon } from "@components"
import { PassportStyles as styles } from "@styles/PassportStyles"
import { AppStatuBar } from "@components/AppStatusBar"
import { savingPassportAction, DefaultState } from "@redux/passport/PassportAction"
import { useSelector, useDispatch } from "react-redux"
import { PassportSelector } from "@redux/passport/PassportSelector"
import { View, Text, ScrollView, TouchableOpacity, Platform, VirtualizedList } from "react-native"
import Header from "./components/Header"
import Map from "./components/Map"
import VisitedCountries from "./VisitedCountries"
import { useFocusEffect } from "@react-navigation/native"
import CountryDropDown from "./CountryDropDown"
import { airportSelectors } from "@redux/airports/AirportSelector"
import { useLanguageHelper } from "@helpers/LanguageHelper"

const Passport = ({ navigation: { navigate } }) => {
  const dispatch = useDispatch()
  const [enableSave, setEnableSave] = useState(false)
  const [searchedCountryDetails, setSearchedCountryDetails] = useState({})
  const [open, setOpen] = useState(false)
  const [editable, setEditable] = useState(false)
  const [saveSuccess, setSaveSuccess] = useState(false)
  const [data, setData] = useState([])
  const [listView, setListView] = useState(false)
  const continentList = useSelector(PassportSelector.passportCountries)
  const passportCountries = useSelector(airportSelectors.airportList)
  const { translation } = useLanguageHelper()

  const savingPassportLoader = useSelector(PassportSelector.savingPassportLoader)
  const deleteCountryLoader = useSelector(PassportSelector.deleteCountryLoader)
  const savingPassportSucess = useSelector(PassportSelector.savingPassportSucess)
  const UserCountries = useSelector(PassportSelector.UserCountries)
  const [isInputFocused, setIsInputFocused] = useState(false)
  const [isItemSlected, setIsItemSelcted] = useState(false)
  const [isOtherFocued, setIsOtherFocued] = useState(false)
  const [fieldValue, setFieldValue] = useState("")

  const handleSearchCountry = (address: any) => {
    setSearchedCountryDetails(address)
    setEnableSave(false)
    setTimeout(() => setEnableSave(true), 1)
  }
  const saveCountry = () => {
    const seletedCountry = continentList.find(
      (x) => x.country.toUpperCase() === searchedCountryDetails?.english_name.toUpperCase(),
    )

    let continent = continentList.find((value) => value.country_id === seletedCountry.country_id)

    let newDestination = {}
    if (!continent && seletedCountry.country === "GREENLAND") {
      const selected = continentList.find(
        (x) => x.english_name.toUpperCase() === searchedCountryDetails?.english_name,
      )
      newDestination = {
        ...selected,
        destination: searchedCountryDetails?.destination,
      }
    } else {
      newDestination = {
        ...seletedCountry,
        continent_id: continent.continent_id,
        english_name: seletedCountry.country,
        destination: searchedCountryDetails?.destination,
      }
    }
    if (newDestination) {
      dispatch(savingPassportAction(newDestination))
    }
  }
  //map rerendring
  useEffect(() => {
    if (!savingPassportSucess) return
    if (savingPassportSucess) {
      setSaveSuccess(true)
      setTimeout(() => {
        setSaveSuccess(false), setEnableSave(false)
        setTimeout(() => setEnableSave(true), 1000)
      }, 2000)
      dispatch(DefaultState())
    }
    return () => {
      dispatch(DefaultState())
    }
  }, [savingPassportSucess])

  useFocusEffect(
    React.useCallback(() => {
      setData(
        UserCountries && UserCountries[0] && UserCountries[0].passport_countries
          ? UserCountries[0].passport_countries
          : [],
      )
    }, [UserCountries]),
  )

  const toggleListView = () => {
    setIsOtherFocued(true)
    setListView(true)
    setSearchedCountryDetails("")
    setIsInputFocused(false)
    setEnableSave(false)
    setFieldValue("")
  }
  return (
    <SafeAreaa edges={["top"]} style={styles.safeArea}>
      <ScrollView style={{ marginBottom: 10 }} nestedScrollEnabled={true}>
        <TouchableOpacity
          activeOpacity={1}
          onPress={() => {
            //setIsOtherFocued(true)
          }}
        >
          <AppStatuBar />
          <Header listView={listView} setListView={setListView} />
          <View style={styles.dropDownContainer}>
            <CountryDropDown
              onSelectItem={handleSearchCountry}
              setIsItemSelcted={setIsItemSelcted}
              isInputFocused={isInputFocused}
              setIsInputFocused={setIsInputFocused}
              setListView={setListView}
              isOtherFocued={isOtherFocued}
              fieldValue={fieldValue}
              setFieldValue={setFieldValue}
              inputContainer={styles.inputContainer}
              setIsOtherFocued={setIsOtherFocued}
            />
          </View>
          <View style={styles.horizentalLine}></View>

          {listView ? (
            <VisitedCountries
              data={data}
              setEditable={setEditable}
              editable={editable}
              deleteCountryLoader={deleteCountryLoader}
              dispatch={dispatch}
            />
          ) : (
            <>
              <TouchableOpacity
                activeOpacity={0.5}
                onPress={toggleListView}
                style={styles.listButton}
              >
                <Text style={styles.ListText}>{translation("GENERAL.LIST")}</Text>
              </TouchableOpacity>
              <View
                style={[
                  styles.mapViews,
                  { opacity: saveSuccess ? 0.5 : savingPassportLoader ? 0.5 : 1 },
                ]}
              >
                {enableSave ? (
                  <Map
                    data={UserCountries}
                    searchedCountryDetails={searchedCountryDetails}
                    numbering="1"
                  />
                ) : searchedCountryDetails?.english_name ? (
                  <View style={styles.Loading}>
                    <Text>{translation("GENERAL.LOADING")}</Text>
                  </View>
                ) : (
                  <Map
                    data={UserCountries}
                    searchedCountryDetails={searchedCountryDetails}
                    numbering="2"
                  />
                )}
                {/* {savingPassportLoader && (
                  <Loader style={{ height: 70, flex: 1, zIndex: 111 }} color="green" />
                )} */}
                <View style={styles.mypassport}>
                  {savingPassportLoader ? (
                    <Loader style={{ height: 70, flex: 1, zIndex: 111 }} color="green" />
                  ) : enableSave && !saveSuccess ? (
                    <TouchableOpacity
                      activeOpacity={0.5}
                      onPress={saveCountry}
                      style={styles.saveButton}
                    >
                      <Text style={styles.saveButtonText}>{translation("GENERAL.SAVE")}</Text>
                    </TouchableOpacity>
                  ) : (
                    <View style={[styles.saveButton, { backgroundColor: "transparent" }]} />
                  )}
                  <TouchableOpacity
                    onPress={() => {
                      navigate("MyPassport")
                    }}
                  >
                    <>
                      <CachedImage
                        source={require("@assets/images/passport.png")}
                        style={styles.passportImage}
                        resizeMethod={"scale"}
                      />
                      <Text style={styles.MyPassportText}>
                        {translation("PASSPORT.MY_PASSPORT")}
                      </Text>
                    </>
                  </TouchableOpacity>
                </View>
              </View>
            </>
          )}
          {saveSuccess && (
            <View style={styles.DoneArrowView}>
              <CachedImage
                source={require("@assets/Done.png")}
                style={styles.passportImage}
                resizeMethod={"scale"}
              />
            </View>
          )}
        </TouchableOpacity>
      </ScrollView>
    </SafeAreaa>
  )
}

export default Passport
