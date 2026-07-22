import Theme from "@styles/Theme"
import React, { useCallback, useEffect, useRef, useState } from "react"
import { View, FlatList, ScrollView } from "react-native"
import { SafeAreaa } from "@components/SafeArea"
import Header from "./components/Header"
import { FinderStyles as styles } from "@styles/FinderStyles"
import { DatePickerComponent } from "@components"
import Headline from "./components/Headline"

import { AppStatuBar } from "@components/AppStatusBar"
import Button from "@modules/FinderScreen/components/Button"
import Dots from "./components/Dots"
import NavigationService from "@navigation/NavigationService"

import { TRAVEL_LIMIT } from "@helpers/constant"
import { getNextMonths, getMonthName } from "@helpers/UtilsHelper"
import LimitButton from "./components/LimitButton"
import MonthButton from "./components/MonthButton"
import PriceInput from "./components/PriceInput"
import OverlaySpinner from "react-native-loading-spinner-overlay"
import { getMinimumDate } from "@helpers/UtilsHelper"

const FinderDates = () => {
  const [selectedLimit, setSelectedLimit] = useState("")
  const [months, setMonths] = useState([])
  const [priceFrom, setPriceFrom] = useState("")
  const [priceTo, setPriceTo] = useState("")
  const [selectedMonth, setSelectedMonth] = useState(null)
  const [dateFrom, setDateFrom] = useState("")
  const [dateTo, setDateTo] = useState("")

  useEffect(() => {
    setMonths(getNextMonths())
  }, [])

  const renderSeparator = () => {
    return <View style={{ height: "100%", width: 6 }}></View>
  }

  const getFirstFilterSelected = () => {
    if (dateFrom !== "" && dateTo !== "") {
      return true
    }
    return false
  }
  const getSecondFilterSelected = () => {
    if (selectedLimit !== "") {
      return true
    }
    return false
  }
  const resetFirstFilter = () => {
    setDateFrom("")
    setDateTo("")
  }
  const resetSecondFilter = () => {
    setSelectedMonth(null)
    setSelectedLimit("")
  }

  const handleOnPress = () => {
    if (priceFrom !== "" && priceTo !== "") {
      let firstValue = Number(priceFrom)
      let secondValue = Number(priceTo)
      if (secondValue < firstValue) {
        alert(`maximum amount shouldn't be smaller than minimum`)
      } else {
        NavigationService.navigate("FinderSuggestions")
      }
    } else if ((priceFrom == "" && priceTo !== "") || (priceTo == "" && priceFrom !== "")) {
      alert(`please select both amounts`)
    } else {
      NavigationService.navigate("FinderSuggestions")
    }
  }
  return (
    <SafeAreaa
      style={{ backgroundColor: Theme.custom.white, flex: 1 }}
      edges={["right", "top", "left"]}
    >
      <AppStatuBar />
      <Header title={"READY TO INSPIRE YOU"} />
      <ScrollView style={styles.scrollContainer}>
        <Headline text1={"Do you know when are you travelling?"} />
        <View style={styles.datesInputs}>
          <DatePickerComponent
            value={dateFrom}
            onDateSelect={(date) => {
              setDateFrom(date)
              resetSecondFilter()
            }}
            style={styles.dateText}
            placeholderTextColor={Theme.custom.black}
            containerStyle={styles.datePicker}
            placeholder="Date from"
            focusedStyle={styles.selectedBorder}
            showBorderStyleIfValue={true}
            blur={getSecondFilterSelected()}
          />
          <DatePickerComponent
            value={dateTo}
            onDateSelect={(date) => {
              setDateTo(date)
              resetSecondFilter()
            }}
            style={styles.dateText}
            placeholderTextColor={Theme.custom.black}
            containerStyle={styles.datePicker}
            placeholder="Date to"
            minimumDate={getMinimumDate(dateFrom)}
            disabled={dateFrom == ""}
            focusedStyle={styles.selectedBorder}
            showBorderStyleIfValue={true}
            blur={getSecondFilterSelected()}
          />
        </View>
        <View>
          <Headline text1={"How long would you like to travel?"} />
          <View style={styles.limitsContainer}>
            {TRAVEL_LIMIT.map((item) => {
              return (
                <LimitButton
                  disabled={getFirstFilterSelected()}
                  text={item.title}
                  key={item.id}
                  onPress={() => {
                    if (selectedLimit == item.title) {
                      setSelectedLimit("")
                    } else {
                      setSelectedLimit(item.title)
                      resetFirstFilter()
                    }
                  }}
                  selected={selectedLimit == item.title}
                />
              )
            })}
          </View>
          <Headline text1={"When do you want to go?"} text2={"(Optional)"} />
          <View style={styles.monthsContainer}>
            <FlatList
              keyboardShouldPersistTaps="handled"
              horizontal={true}
              showsHorizontalScrollIndicator={false}
              keyExtractor={(item, index) => `${index}`}
              contentContainerStyle={{ paddingHorizontal: 18 }}
              style={{ flex: 1 }}
              data={months}
              renderItem={({ item }) => (
                <MonthButton
                  text={item?.monthName}
                  onPress={() => {
                    if (selectedMonth == item) {
                      setSelectedMonth(null)
                    } else {
                      setSelectedMonth(item)
                      resetFirstFilter()
                    }
                  }}
                  selected={selectedMonth == item}
                  disabled={getFirstFilterSelected()}
                />
              )}
              ItemSeparatorComponent={renderSeparator}
            />
          </View>
        </View>
        <Headline text1={"Budget flight"} text2={"(Optional)"} />
        <View style={styles.priceInputs}>
          <PriceInput
            value={priceFrom}
            onChangeText={(text) => setPriceFrom(text)}
            placeholder={"Price from"}
            keyboardType="numeric"
            returnKeyType="done"
            placeholderTextColor={"black"}
            focusedStyle={styles.selectedBorder}
            showBorderStyleIfValue={true}
          />
          <PriceInput
            value={priceTo}
            onChangeText={(text) => setPriceTo(text)}
            placeholder={"Price to"}
            keyboardType="numeric"
            returnKeyType="done"
            placeholderTextColor={"black"}
            focusedStyle={styles.selectedBorder}
            showBorderStyleIfValue={true}
          />
        </View>
        <Button
          selected={getFirstFilterSelected() == true || getSecondFilterSelected() == true}
          onPress={() => {
            handleOnPress()
            // NavigationService.navigate("FinderAirportsScreen")
          }}
          disabled={getFirstFilterSelected() == false && getSecondFilterSelected() == false}
          text={"YOU GOT IT"}
        />
      </ScrollView>
      <View>
        <Dots activeIndex={2} />
      </View>
      <OverlaySpinner color={Theme.ui.appSecondaryColor} visible={false} />
    </SafeAreaa>
  )
}

export default FinderDates
