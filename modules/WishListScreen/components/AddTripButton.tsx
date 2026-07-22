import React from "react"
import { View, TouchableOpacity } from "react-native"
import { Label18Bold } from "@components/Text"
import { CachedImage } from "@components"
import { WishListStyles as styles } from "@styles/WishListStyles"
import { useLanguageHelper } from "@helpers/LanguageHelper"

interface Props {
  onPress: () => void
}

const AddTripButton = ({ onPress }: Props) => {
  const { translation } = useLanguageHelper()

  return (
    <TouchableOpacity onPress={onPress} activeOpacity={0.5} style={{ marginLeft: 18 }}>
      <View style={styles.addTrip}>
        <CachedImage source={require("@assets/images/plus_green.png")} style={styles.addTripIcon} />
        <Label18Bold style={styles.addTripTitle}>
          {translation("MYTRIPS.CREATE_A_TRIP")}
        </Label18Bold>
      </View>
    </TouchableOpacity>
  )
}

export default AddTripButton
