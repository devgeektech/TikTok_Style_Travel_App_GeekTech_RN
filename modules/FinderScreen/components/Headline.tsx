import React from "react"
import { View } from "react-native"
import { FinderStyles as styles } from "@styles/FinderStyles"
import { Label15Bold, Label10Light } from "@components"
interface Props {
  text1: string
  text2?: string
}

const Headline = ({ text1, text2 }: Props) => {
  return (
    <View style={styles.headlineContainer}>
      <Label15Bold style={styles.headlineText}>{text1}</Label15Bold>
      <Label10Light style={styles.multiChoice}>{text2}</Label10Light>
    </View>
  )
}

export default Headline
