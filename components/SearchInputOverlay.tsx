import { Input } from "."

import { SignUpStyle } from "@styles/SignUpStyle"
import Theme from "@styles/Theme"
import _ from "lodash"
import React, { useEffect, useState } from "react"
import { Text, FlatList, Keyboard, View } from "react-native"
import { TouchableOpacity } from "react-native-gesture-handler"

const airportsData = require("../assets/airports.json")
import { useSelector } from "react-redux"
import { airportSelectors } from "@redux/airports/AirportSelector"
import { useLanguageHelper } from "@helpers/LanguageHelper"

export const SearchableInputOverlay = ({
  isOtherFocued = false,
  onSelectItem = (any) => {},
  inputStyle = {},
  overLayStyle = {},
  inputContainerStyle = SignUpStyle.overDropDown,
  initialValue,
  image,
  scrollEnabled = false,
  onClickItem = (any) => {},
}) => {
  const [dropDownItem, setDropDownItem] = useState([])
  const [isItemSlected, setIsItemSelcted] = useState(false)
  const [isInputFocused, setIsInputFocused] = useState(false)
  const [fieldValue, setFieldValue] = useState(initialValue || "")
  const airportList = useSelector(airportSelectors.airportList)
  useEffect(() => {
    if (isOtherFocued && !isItemSlected) {
      setFieldValue("")
      setDropDownItem([])
    }
  }, [isOtherFocued, isItemSlected])

  const { translation } = useLanguageHelper()

  const searchItems = (text) => {
    const newData = airportList?.filter((item) => {
      const airportName = `${item.name.toUpperCase()}`
      const IATA = `${item.iata.toUpperCase()}`
      const city = `${item.city.toUpperCase()}`
      const country = `${item.country.toUpperCase()}`
      const alternativeName = `${item.alternative_name.toUpperCase()}`
      const textData = text.toUpperCase()

      return (
        airportName.includes(textData) ||
        IATA.includes(textData) ||
        city.includes(textData) ||
        country.includes(textData) ||
        alternativeName.includes(textData)
      )
    })

    setDropDownItem(newData)
    setFieldValue(text)
  }

  const renderItem = ({ item }) => (
    <TouchableOpacity
      onPress={() => {
        setFieldValue(item.name)
        setIsInputFocused(false)
        setIsItemSelcted(true)
        setDropDownItem([])
        onSelectItem(item.name)
        onClickItem(item)
      }}
    >
      <Text style={{ paddingHorizontal: 10, paddingVertical: 6 }}>{item.name}</Text>
    </TouchableOpacity>
  )

  return (
    <>
      <Input
        onFocus={() => {
          setIsItemSelcted(false)
          setIsInputFocused(true)
          if (fieldValue) {
            searchItems(fieldValue)
          }
        }}
        placeholder={translation("REGISTER.REFERENCE_AIRPORT")}
        placeholderTextColor={Theme.ui.grey}
        onChangeText={searchItems}
        value={fieldValue}
        style={inputStyle}
        containerStyle={inputContainerStyle}
        image={image}
      />

      {dropDownItem.length > 0 && fieldValue?.length >= 3 && (
        <FlatList
          keyboardShouldPersistTaps="handled"
          nestedScrollEnabled={true}
          style={[SignUpStyle.overDropDown, overLayStyle]}
          contentContainerStyle={{ zIndex: 10 }}
          windowSize={7}
          initialNumToRender={7}
          data={dropDownItem}
          keyExtractor={(item, index) => `${item.airport_id}-${index}`}
          renderItem={renderItem}
          scrollEnabled={scrollEnabled}
        />
      )}
    </>
  )
}
