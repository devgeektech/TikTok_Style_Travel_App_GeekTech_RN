import { View, TouchableOpacity } from "react-native"
import React from "react"
import { FullActivityStyles as styles } from "@styles/FullActivityStyles"
import { Label25Bold } from "@components/Text"
import Theme from "@styles/Theme"
import { AppIcon } from "@components/AppIcon"
import NavigationService from "@navigation/NavigationService"

interface IPropTypes {
  onPressPlay: () => void
  name?: string
}

const FullActivityHeader = (props: IPropTypes) => {
  return (
    <View style={styles.headerContainer}>
      <TouchableOpacity
        style={styles.backButton}
        onPress={() => {
          NavigationService.goBack()
        }}
      >
        <AppIcon
          icon={{
            name: "ii/ios-chevron-back-outline",
            color: Theme.brand.primary,
            size: 30,
          }}
        />
      </TouchableOpacity>
      <Label25Bold
        style={{ color: Theme.custom.white, width: "60%", textAlign: "center" }}
        numberOfLines={1}
      >
        {props?.name || "Abc"}
      </Label25Bold>
    </View>
  )
}

export default FullActivityHeader
