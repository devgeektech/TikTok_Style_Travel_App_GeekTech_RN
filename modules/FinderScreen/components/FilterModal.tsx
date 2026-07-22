import React from "react"
import {
  TouchableOpacity,
  StyleSheet,
  TextStyle,
  ViewStyle,
  View,
  Dimensions,
  Platform,
} from "react-native"
import Modal from "react-native-modal"
import Theme from "@styles/Theme"
import { SafeAreaa, Label20Bold, AppStatuBar, Label15 } from "@components"

const { width } = Dimensions.get("window")
interface Props {
  modalVisible: boolean
  setModalVisible: (v: boolean) => void
}

const FilterModal = ({ modalVisible, setModalVisible }: Props) => {
  return (
    // <SafeAreaa edges={["top"]}>
    <Modal
      animationIn={"fadeInDown"}
      animationOut={"fadeOutUp"}
      onSwipeComplete={() => {
        setModalVisible(false)
      }}
      swipeDirection={["up"]}
      isVisible={modalVisible}
      style={{
        justifyContent: "flex-start",
        marginTop: Platform.OS == "ios" ? 90 : 75,
        marginHorizontal: 0,
      }}
      coverScreen={false}
      backdropOpacity={0}
      onBackdropPress={() => setModalVisible(false)}
    >
      <View style={styles.container}>
        <AppStatuBar />
        <View style={styles.innerView}>
          <Label20Bold style={styles.label}>Sort by price</Label20Bold>
          <TouchableOpacity
            style={styles.button}
            onPress={() => {
              setModalVisible(false)
            }}
          >
            <Label15 style={{ color: Theme.custom.black }}>
              <Label15 style={{ color: Theme.custom.black, fontWeight: "bold" }}>LOW </Label15>to
              High
            </Label15>
          </TouchableOpacity>
          <TouchableOpacity
            style={styles.button}
            onPress={() => {
              setModalVisible(false)
            }}
          >
            <Label15 style={{ color: Theme.custom.black }}>
              <Label15 style={{ color: Theme.custom.black, fontWeight: "bold" }}>HIGH </Label15>to
              Low
            </Label15>
          </TouchableOpacity>
          <TouchableOpacity
            style={{ marginTop: 19 }}
            onPress={() => {
              setModalVisible(false)
            }}
          >
            <View style={styles.buttonClose} />
          </TouchableOpacity>
        </View>
      </View>
    </Modal>
    // </SafeAreaa>
  )
}

const styles = StyleSheet.create({
  container: {
    width: "100%",
    height: 180,
    backgroundColor: Theme.custom.white,
    borderBottomLeftRadius: 20,
    borderBottomRightRadius: 20,
  },
  innerView: { flex: 1, alignItems: "center" },
  label: { color: Theme.custom.black, marginTop: 15 },
  button: {
    justifyContent: "center",
    alignItems: "center",
    width: width - 100,
    borderRadius: 22,
    borderWidth: 1,
    borderColor: Theme.custom.black,
    paddingVertical: 6,
    marginTop: 15,
  },
  buttonClose: {
    width: 60,
    height: 4,
    borderRadius: 50,
    backgroundColor: "#CACACA",
  },
})

export default FilterModal
