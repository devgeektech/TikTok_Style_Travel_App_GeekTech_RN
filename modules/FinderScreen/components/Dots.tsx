import React from "react"
import { View, StyleSheet } from "react-native"
import Theme from "@styles/Theme"
interface Props {
  activeIndex: number
}

const Dots = ({ activeIndex }: Props) => {
  return (
    <View style={styles.container}>
      {[0, 1, 2].map((i) => {
        return <View style={[styles.active, i !== activeIndex && styles.inActive]} />
      })}
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    justifyContent: "center",
    marginTop: 10,
    marginBottom: 27,
  },
  active: {
    width: 10,
    height: 10,
    borderRadius: 5,
    backgroundColor: Theme.ui.inputBorderColor,
    marginHorizontal: 5,
  },
  inActive: { opacity: 0.3 },
})
export default Dots
