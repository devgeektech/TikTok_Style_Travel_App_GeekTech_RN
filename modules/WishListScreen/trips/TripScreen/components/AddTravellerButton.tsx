import React from "react"
import { View, TouchableOpacity } from "react-native"
import { Label14, Label18Bold } from "@components/Text"
import { CachedImage } from "@components"
import { TripsStyles as styles } from "@styles/TripsStyles"
import { useLanguageHelper } from "@helpers/LanguageHelper"

interface Props {
  onPress: () => void
}

const AddTravellerButton = ({ onPress }: Props) => {
  const { translation } = useLanguageHelper()

  return (
    <TouchableOpacity onPress={onPress} activeOpacity={0.5} style={{ marginLeft: 16 }}>
      <View style={styles.addTraveller}>
        <CachedImage
          source={require("@assets/images/plus_green.png")}
          style={styles.addTravellerIcon}
        />
      </View>
      <Label14 style={styles.addTravellerTitle}>{translation("NEWTRIP.ADD_NEW_TRAVELLER")}</Label14>
    </TouchableOpacity>
  )
}

export default AddTravellerButton
