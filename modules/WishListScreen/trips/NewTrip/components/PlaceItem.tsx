import React, { memo } from "react"
import { View, TouchableOpacity } from "react-native"
import { TripsStyles as styles } from "@styles/TripsStyles"
import { Label14Bold, AppIcon, DatePickerComponent } from "@components"
import Headline from "./Headline"
import Theme from "@styles/Theme"
import { getMinimumDate } from "@helpers/UtilsHelper"
import { useLanguageHelper } from "@helpers/LanguageHelper"
import { useSelector } from "react-redux"
import { UserSelector } from "@redux/user/UserSelector"
interface PlaceItem {
  removePlace: (item: any) => void
  onStartDateSelect: (date: string) => void
  onEndDateSelect: (date: string) => void
}

const DatesComponent = ({ item, onStartDateSelect, onEndDateSelect }) => {
  const { translation } = useLanguageHelper()

  return (
    <View style={styles.placeDatesContainer}>
      <DatePickerComponent
        value={item?.startDate}
        onDateSelect={(date) => {
          onStartDateSelect(date)
        }}
        style={styles.input(item?.startDate !== "" ? "400" : "400")}
        placeholderTextColor={item?.startDate !== "" ? Theme.custom.black : Theme.ui.inputBorder}
        containerStyle={styles.inputContainer}
        placeholder={translation("GENERAL.START_DATE")}
        focusedStyle={styles.selectedBorder}
        androidTextStyle={{ marginTop: 4 }}
      />
      <DatePickerComponent
        value={item?.endDate}
        onDateSelect={(date) => {
          onEndDateSelect(date)
        }}
        style={styles.input(item?.endDate !== "" ? "400" : "400")}
        placeholderTextColor={item?.endDate !== "" ? Theme.custom.black : Theme.ui.inputBorder}
        containerStyle={styles.inputContainer}
        placeholder={translation("GENERAL.END_DATE")}
        focusedStyle={styles.selectedBorder}
        minimumDate={getMinimumDate(item?.startDate)}
        disabled={item?.startDate == ""}
        androidTextStyle={{ marginTop: 4 }}
      />
    </View>
  )
}
const PlaceItem = ({ item, removePlace, onStartDateSelect, onEndDateSelect }) => {
  const { translation } = useLanguageHelper()
  const language = useSelector(UserSelector.userLanguage)

  return (
    <View style={styles.placeItemContainer}>
      <View style={styles.placeItemView}>
        <Label14Bold style={{ color: Theme.custom.white }}>
          {language == "es" ? item?.spanish_name : item?.english_name}
        </Label14Bold>
        <TouchableOpacity
          onPress={() => removePlace(item)}
          style={{ marginLeft: 10 }}
          activeOpacity={0.5}
        >
          <AppIcon
            icon={{
              name: "fh/x",
              color: Theme.custom.white,
              size: 20,
            }}
          />
        </TouchableOpacity>
      </View>
      <Headline
        text1={translation("NEWTRIP.WHEN")}
        text2={translation("NEWTRIP.WHEN_OPTIONAL")}
        style={{ marginLeft: 0, marginTop: 10 }}
      />
      <DatesComponent
        item={item}
        onStartDateSelect={onStartDateSelect}
        onEndDateSelect={onEndDateSelect}
      />
    </View>
  )
}

export default memo(PlaceItem)
