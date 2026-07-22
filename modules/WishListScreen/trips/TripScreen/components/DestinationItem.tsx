import React, { FC } from "react"
import { View, TouchableOpacity } from "react-native"
import { Label11Bold, Label22Bold } from "@components/Text"
import { CachedImage } from "@components"
import { TripsStyles as styles } from "@styles/TripsStyles"
import Theme from "@styles/Theme"
import NavigationService from "@navigation/NavigationService"
import { useLanguageHelper } from "@helpers/LanguageHelper"
import { useSelector } from "react-redux"
import { UserSelector } from "@redux/user/UserSelector"

interface HeaderProps {
  item: any
  selectedDestination: any
  onClickDestination: (d) => void
}

const DestinationItem: FC<HeaderProps> = ({ item, selectedDestination, onClickDestination }) => {
  const { translation } = useLanguageHelper()
  const language = useSelector(UserSelector.userLanguage)

  if (item?.isButton && item?.isButton == true) {
    return (
      <TouchableOpacity
        style={styles.addDestinationButton}
        onPress={() => {
          NavigationService.navigate("NewTripScreen", { update: true })
        }}
      >
        <View style={styles.addDestinationIconView}>
          <CachedImage
            source={require("@assets/images/plus_green.png")}
            style={styles.addDestinationIcon}
          />
        </View>
        <Label11Bold style={styles.addDestinationTitle}>
          {translation("NEWTRIP.ADD_DESTINATON")}
        </Label11Bold>
      </TouchableOpacity>
    )
  } else {
    return (
      <TouchableOpacity
        onPress={() => {
          onClickDestination(item)
        }}
        activeOpacity={0.5}
        style={styles.addDestinationButton}
      >
        <View style={styles.destinationItem}>
          <Label22Bold style={styles.destinationName}>
            {language == "es" ? item?.place?.english_name : item?.place?.english_name}
          </Label22Bold>
          <View
            style={[
              styles.destinationSelectedView,
              {
                backgroundColor:
                  item?.trip_destination_id == selectedDestination?.trip_destination_id
                    ? Theme.brand.primary
                    : Theme.custom.white,
              },
            ]}
          />
        </View>
      </TouchableOpacity>
    )
  }
}

export default DestinationItem
