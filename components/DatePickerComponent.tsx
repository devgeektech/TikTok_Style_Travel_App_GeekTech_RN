import { useLanguageHelper } from "@helpers/LanguageHelper"
import theme from "@styles/Theme"
import moment from "moment"
import React, { useState, FC, useEffect, memo } from "react"
import { StyleSheet, Text, TouchableOpacity, ViewStyle, TextStyle, Platform } from "react-native"
import DatePicker from "react-native-date-picker"
import Icon from "react-native-vector-icons/dist/Feather"

export interface DatePickerComponentProps {
  value: string
  onDateSelect: (date: string) => void
  placeholderTextColor?: string
  containerStyle?: ViewStyle
  placeholder?: string
  iconName?: string
  style?: TextStyle
  onOpenDatePicker: () => void
  onCloseDatePicker: () => void
  focusedStyle?: ViewStyle
  minimumDate?: any
  disabled?: boolean
  noMinimumDate?: boolean
  showBorderStyleIfValue?: boolean
  blur?: boolean
  androidTextStyle?: TextStyle
}

export const DatePickerComponent: FC<DatePickerComponentProps> = memo(
  ({
    value,
    placeholder,
    onDateSelect,
    iconName,
    style,
    containerStyle,
    placeholderTextColor,
    onOpenDatePicker = () => null,
    onCloseDatePicker = () => null,
    focusedStyle = {},
    minimumDate,
    disabled = false,
    noMinimumDate = false,
    showBorderStyleIfValue = false,
    blur = false,
    androidTextStyle = {},
  }) => {
    const [isDatePickerVisible, setDatePickerVisibility] = useState(false)
    const [date, setDate] = useState(new Date())

    useEffect(() => {
      setInitialDate()
    }, [])

    const { translation } = useLanguageHelper()

    const setInitialDate = () => {
      if (value !== "") {
        const startDate = moment(value, "DD/MM/YYYY").toDate()
        setDate(startDate)
      } else {
        if (minimumDate !== undefined) {
          setDate(minimumDate)
        }
      }
    }
    const showDatePicker = () => {
      setDatePickerVisibility(true)
      onOpenDatePicker?.()
    }
    const hideDatePicker = () => {
      setDatePickerVisibility(false)
      onCloseDatePicker?.()
    }
    const handleConfirm = (date) => {
      hideDatePicker()
      setDate(date)
      const dateString = moment(date, "DD/MM/YYYY").format("DD/MM/YYYY")
      onDateSelect(dateString)
    }

    const getMinimumDate = (minimumDate) => {
      return noMinimumDate == false ? (minimumDate ? minimumDate : new Date()) : null
    }
    return (
      <>
        <TouchableOpacity
          disabled={disabled}
          activeOpacity={0.5}
          onPress={() => showDatePicker()}
          style={[
            styles.Container,
            { ...containerStyle },
            value?.length > 0 && { ...focusedStyle },
            showBorderStyleIfValue == true && value?.length > 0 && { ...focusedStyle },
            blur == true && styles.blurView,
          ]}
        >
          {!!iconName && (
            <Icon style={styles.icon} name={iconName} size={23} color={theme.ui.inputIcon} />
          )}
          <Text
            style={[
              Platform.OS == "ios" ? styles.text : { ...styles.textAndroid, ...androidTextStyle },
              { color: value ? theme.text.labelDark : placeholderTextColor },
              { ...style },
              blur == true && styles.blurText,
            ]}
          >
            {value ? value : placeholder ? placeholder : ""}
          </Text>
        </TouchableOpacity>

        <DatePicker
          modal
          open={isDatePickerVisible}
          date={date}
          onConfirm={handleConfirm}
          onCancel={() => {
            setDatePickerVisibility(false)
          }}
          minimumDate={getMinimumDate(minimumDate)}
          mode="date"
          androidVariant={"iosClone"}
          title={translation("SETTINGS.SELECT_DATE")}
          cancelText={translation("GENERAL.CANCEL")}
          confirmText={translation("GENERAL.CONFIRM")}
        />
      </>
    )
  },
)

const styles = StyleSheet.create({
  Container: {
    borderWidth: 1,
    borderRadius: 10,
    borderColor: theme.ui.inputBorder,
    backgroundColor: theme.ui.backgroundWhite,
    flexDirection: "row",
    alignItems: "center",
  },
  icon: {
    marginLeft: 10,
  },
  text: {
    flex: 1,
    padding: 15,
  },
  textAndroid: {
    marginTop: 17,
  },
  blurText: { color: theme.custom.borderColor },
  blurView: { borderColor: theme.custom.borderColor },
})
