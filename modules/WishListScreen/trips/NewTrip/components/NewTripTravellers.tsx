import React from "react"
import { View, TouchableOpacity, LogBox } from "react-native"
import { TripsStyles as styles } from "@styles/TripsStyles"
import { CachedImage, CachedBackgroundImage } from "@components"
import { Label12Bold } from "@components/Text"
LogBox.ignoreLogs([
  "VirtualizedLists should never be nested", // TODO: Remove when fixed
])
interface Props {
  travellers: any
  onRemove: (t: any) => void
}

const NewTripTravellers = ({ travellers, onRemove }: Props) => {
  return (
    <View style={styles.travellersContainer}>
      {travellers.map((t, i) => (
        <View style={styles.travellerItem} key={i}>
          <CachedBackgroundImage
            source={{ uri: t.thumbnail }}
            style={styles.travellerImage}
            imageStyle={styles.travellerImageBorder}
          >
            <TouchableOpacity style={styles.crossButton} onPress={() => onRemove(t)}>
              <CachedImage
                source={require("@assets/images/redBorderCross.png")}
                style={styles.crossImage}
              />
            </TouchableOpacity>
          </CachedBackgroundImage>
          <Label12Bold style={styles.travellerName}>{t.username}</Label12Bold>
        </View>
      ))}
    </View>
  )
}

export default NewTripTravellers
