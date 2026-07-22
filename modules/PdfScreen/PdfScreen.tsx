import React, { useEffect, useState } from "react"
import { StyleSheet, Dimensions, View } from "react-native"
import { SafeAreaa } from "@components"
import Theme from "@styles/Theme"
import OverlaySpinner from "react-native-loading-spinner-overlay"
import Pdf from "react-native-pdf"
const PdfScreen = ({ route }) => {
  const [loading, setLoading] = useState(false)
  const [path, setPath] = useState("")
  useEffect(() => {
    initializePdf()
  }, [])

  const initializePdf = () => {
    const { pdfPath } = route.params
    if (pdfPath && pdfPath !== "") {
      setPath(pdfPath)
    } else {
      setLoading(false)
    }
  }
  return (
    <SafeAreaa style={styles.container}>
      {path !== "" && (
        <View style={styles.container}>
          <Pdf
            source={{ uri: path, cache: true }}
            onLoadComplete={() => {
              setLoading(false)
            }}
            onError={(error) => {
              console.log(error)
              setLoading(false)
            }}
            style={styles.pdf}
          />
        </View>
      )}
      <OverlaySpinner color={Theme.ui.appSecondaryColor} visible={loading} />
    </SafeAreaa>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Theme.ui.backgroundWhite,
  },
  pdf: {
    flex: 1,
    width: Dimensions.get("window").width,
    height: Dimensions.get("window").height,
  },
})

export default PdfScreen
