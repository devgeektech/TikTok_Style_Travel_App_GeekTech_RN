import theme from "@styles/Theme"
import React from "react"
import { StyleSheet } from "react-native"
import { Modalize } from "react-native-modalize"

export const CustomModal = ({ bottomSheetRef = null, children, ...rest }) => {
  return (
    <Modalize
      disableScrollIfPossible={true}
      adjustToContentHeight
      ref={bottomSheetRef}
      scrollViewProps={{ keyboardShouldPersistTaps: "handled" }}
      withHandle={false}
      handlePosition={"inside"}
      useNativeDriver
      overlayStyle={styles.overlayStyle}
      modalStyle={[styles.modalStyle]}
      {...rest}
    >
      {children}
    </Modalize>
  )
}

const styles = StyleSheet.create({
  modalStyle: {
    backgroundColor: theme.ui.appLogoCardColor,
    justifyContent: "center",
  },
  overlayStyle: { backgroundColor: "transparent" },
})
