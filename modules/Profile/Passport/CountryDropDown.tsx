import { Input } from "@components/Input"

import { SignUpStyle } from "@styles/SignUpStyle"
import Theme from "@styles/Theme"
import _ from "lodash"
import React, { useEffect, useState } from "react"
import { Text, FlatList, Keyboard, View, Platform } from "react-native"
import { TouchableOpacity } from "react-native-gesture-handler"
import { settingsStyles } from "@styles/Settings"
import { FinderStyles as styles } from "@styles/FinderStyles"
import { useSelector } from "react-redux"
import { airportSelectors } from "@redux/airports/AirportSelector"
import { PassportSelector } from "@redux/passport/PassportSelector"
import { UserSelector } from "@redux/user/UserSelector"
import { useLanguageHelper } from "@helpers/LanguageHelper"
const CountryDropDown = ({
  isOtherFocued = false,
  onSelectItem = (any) => {},
  isItemSlected,
  inputContainer = {},
  setIsItemSelcted = (any) => {},
  isInputFocused,
  setIsInputFocused = (any) => {},
  setListView = (any) => {},
  fieldValue,
  setFieldValue = (any) => {},
  setIsOtherFocued = (any) => {},
}) => {
  const countryList = useSelector(airportSelectors.airportList)

  const UserCountries = useSelector(PassportSelector.passportCountries)
  const language = useSelector<any>((state) => state.user.language)
  const [dropDownItem, setDropDownItem] = useState([])
  const [destination, setDestination] = useState("")
  const { translation } = useLanguageHelper()

  useEffect(() => {
    if (isOtherFocued && !isItemSlected) {
      setFieldValue("")
      setDropDownItem([])
    }
  }, [isOtherFocued, isItemSlected])
  const searchItems = (text) => {
    const newData: any = []
    const countriesAdded: any = []
    UserCountries &&
      UserCountries.forEach((value) => {
        const CountryName = `${value.country.toUpperCase()}`
        const CountryNameSpanish = `${
          value.countryNameSpanish && value.countryNameSpanish.toUpperCase()
        }`
        const city = `${value.city.toUpperCase()}`
        const citySpanish = `${value.citySpanish.toUpperCase()}`
        const textData = text.toUpperCase()
        // console.log("CountryName", CountryName)
        // console.log("city", city)
        if (CountryName.includes(textData) || CountryNameSpanish.includes(textData)) {
          // newData.forEach((item) => {
          //   if (item.matchedCountry && CountryName === item.country) {
          //   } else {
          //     newData.push({ ...value, matchedCountry: true })
          //   }
          // })
          if (!countriesAdded.includes(CountryName)) {
            newData.push({ ...value, matchedCountry: true })
            countriesAdded.push(CountryName)
          }
        } else if (city.includes(textData) || citySpanish.includes(textData)) {
          newData.push({ ...value, matchedCity: true })
        }
        // return CountryName.includes(textData) || city.includes(textData)
      })
    setDropDownItem(newData)
    setFieldValue(text)
  }

  const renderItem = ({ item }) => {
    return (
      <TouchableOpacity
        onPress={() => {
          setDestination(item.matchedCountry ? item.country : item.city)
          setFieldValue(item.english_name)
          setIsInputFocused(false)
          setIsItemSelcted(true)
          setDropDownItem([])
          onSelectItem({
            english_name: item.country,
            destination:
              language === "es"
                ? item.matchedCountry
                  ? item.countryNameSpanish
                  : item.citySpanish
                : item.matchedCountry
                ? item.country
                : item.city,
          })
        }}
        style={{
          zIndex: 1,
          backgroundColor:
            item.city === destination
              ? "#FFD159"
              : item.country === destination
              ? "#FFD159"
              : "white",
        }}
      >
        {language === "es" ? (
          <Text style={{ paddingHorizontal: 10, paddingVertical: 6 }}>
            {item.matchedCountry ? item.countryNameSpanish : item.citySpanish}
          </Text>
        ) : (
          <Text style={{ paddingHorizontal: 10, paddingVertical: 6 }}>
            {item.matchedCountry ? item.country : item.city}
          </Text>
        )}
      </TouchableOpacity>
    )
  }
  return (
    <>
      <Input
        onFocus={() => {
          setIsItemSelcted(false)
          setIsInputFocused(true)
          setListView(false)
          if (fieldValue) {
            searchItems(fieldValue)
          }
        }}
        placeholder={translation("PASSPORT.ADD_DESTINATIONS")}
        placeholderTextColor={Theme.ui.grey6}
        onChangeText={searchItems}
        value={fieldValue}
        style={Platform.OS === "ios" ? styles.input : styles.iosInput}
        containerStyle={inputContainer}
        onPressIn={() => {
          setListView(false)
          setIsOtherFocued(false)
        }}
      />
      {dropDownItem.length > 0 && fieldValue?.length >= 2 && (
        <FlatList
          keyboardShouldPersistTaps="handled"
          nestedScrollEnabled={true}
          style={[
            SignUpStyle.overDropDown,
            settingsStyles.overlay,
            { position: "absolute", marginTop: 48, borderWidth: 0.2 },
          ]}
          contentContainerStyle={{ zIndex: 10 }}
          windowSize={7}
          initialNumToRender={7}
          data={dropDownItem}
          keyExtractor={(item, index) => `${item.country_id}-${index}`}
          renderItem={renderItem}
          scrollEnabled
        />
      )}
    </>
  )
}

export default CountryDropDown
