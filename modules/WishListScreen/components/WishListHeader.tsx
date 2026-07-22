import React from "react"
import { View } from "react-native"
import { WishListStyles as styles } from "@styles/WishListStyles"
import { Heading30Bold } from "@components"
import { useLanguageHelper } from "@helpers/LanguageHelper"

interface Props {}

const WishListHeader = ({}: Props) => {
  const { translation } = useLanguageHelper()

  return (
    <View style={styles.headerContainer}>
      <Heading30Bold style={styles.headerText}>{translation("MYTRIPS.TITLE")}</Heading30Bold>
    </View>
  )
}

export default WishListHeader
