import {Heading5} from "@components/Text";
import Theme from "@styles/Theme"
import React, { useState } from "react"
import { View, StyleSheet } from "react-native"

export const RadioButton = ({ ...rest }) => {
  const { items = [],  containerStyle = {},  labelStyle = {}, checkedValue = () => null } = rest
  const [selected, setSelected] = useState()

  return (
      <View style={[{ ...styles.main, ...containerStyle }]} {...rest}>
        {items?.map((item, index): any => {
          return (
              <View
                  key={index}
                  style={[styles.mainContainer]}
                  {...rest}
                  onTouchEnd={() => {
                    setSelected(item.value)
                    checkedValue(item.value)
                  }}
              >
                <View style={[styles.container, { borderWidth: selected === item.value ? 2 : 2 }]}>
                  {selected === item.value && <View style={[styles.icon]} />}
                </View>
                <Heading5 style={[{...styles.terms, ...labelStyle}]}>{item.label}</Heading5>
              </View>
          )
        })}
      </View>
  )
}

const styles = StyleSheet.create({
  main: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  container: {
    height: 25,
    width: 25,
    borderRadius: 50,
    justifyContent: "center",
    alignItems: "center",
    borderWidth: 3,
    borderColor: Theme.ui.radioColor,
  },
  mainContainer: {
    flexDirection: "row",
    alignItems: "center",
  },
  terms: {
    marginHorizontal: 10,
    fontSize: 14,
    color: Theme.ui.backgroundWhite,
    textAlign: "center",
  },
  icon: {
    height: "70%",
    width: "70%",
    borderRadius: 50,
    backgroundColor: Theme.ui.radioColor,
  },
})
