import React, { useState, useEffect } from "react"
import { StyleSheet, Image, Platform } from "react-native"

import { getUnSelectedCategory, getSelectedCategory } from "@helpers/UtilsHelper"

import { CachedImage } from "@components"
interface Props {
  selected: boolean
  name: string
  selectedCategories: any
  selectedImage: any
}

const MarkerImage = ({ selected, name, selectedCategories, selectedImage }: Props) => {
  const [localValue, setLocalValue] = useState()

  useEffect(() => {
    setLocalValue(selected)
  }, [selected, selectedCategories])
  if (Platform.OS === "android") {
    return (
      <>
        <Image
          source={getSelectedCategory(name)}
          style={[
            selected === true ? styles.selectedMarker : styles.marker,
            { display: selectedImage ? "flex" : "none" },
          ]}
        />
        <Image
          source={getUnSelectedCategory(name)}
          style={[
            selected === true ? styles.selectedMarker : styles.marker,
            { display: !selectedImage ? "flex" : "none" },
          ]}
        />
      </>
    )
  }
  return (
    <>
      <CachedImage
        source={getSelectedCategory(name)}
        style={[
          selected === true ? styles.selectedMarker : styles.marker,
          { display: selectedImage ? "flex" : "none" },
        ]}
      />
      <CachedImage
        source={getUnSelectedCategory(name)}
        style={[
          selected === true ? styles.selectedMarker : styles.marker,
          { display: !selectedImage ? "flex" : "none" },
        ]}
      />
    </>
  )
}

const styles = StyleSheet.create({
  marker: {
    width: 50,
    height: 65,
  },
  selectedMarker: {
    width: 50,
    height: 70,
  },
})

export default MarkerImage
