import React from "react"
import { ActivityIndicator, View, StyleSheet } from "react-native"
import PropTypes from "prop-types"
import Theme from "@styles/Theme"

export const Loader = (props) => {
  return (
    <View style={[style.wrapper, props?.style]}>
      <ActivityIndicator color={props?.color || Theme.custom.black} />
    </View>
  )
}

Loader.propTypes = {
  color: PropTypes.string,
  style: PropTypes.object,
}

const style = StyleSheet.create({
  wrapper: { flex: 1, justifyContent: "center", alignItems: "center" },
})
