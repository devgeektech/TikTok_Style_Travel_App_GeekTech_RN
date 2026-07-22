import React from "react"

import { Label30Bold, Label20Bold } from "@components/Text"
import { View, TouchableOpacity, StyleSheet } from "react-native"
import Theme from "@styles/Theme"
import { CachedBackgroundImage } from "@components"
import { translateMusicName } from "@helpers/UtilsHelper"

interface Props {
  item: any
  onPress: (item: any) => void
}

const MusicCategory = ({ item, onPress }: Props) => {
  console.log(item)
  return (
    <View style={styles.container}>
      <Label30Bold style={styles.name}>{translateMusicName(item.name)}</Label30Bold>
      <View style={styles.subContainer} />
      <View style={styles.wrapper}>
        {item?.subCategories?.map((cat, index) => {
          return (
            <TouchableOpacity
              key={index}
              style={styles.button}
              onPress={() => {
                onPress(cat)
              }}
              activeOpacity={0.6}
            >
              <CachedBackgroundImage style={styles.catImage} source={{ uri: cat.image }}>
                <Label20Bold style={styles.catName}>{translateMusicName(cat?.name)}</Label20Bold>
              </CachedBackgroundImage>
            </TouchableOpacity>
          )
        })}
      </View>
    </View>
  )
}

const styles = StyleSheet.create({
  container: { marginHorizontal: 23, marginBottom: 43 },
  name: { color: Theme.custom.white },
  subContainer: {
    width: "100%",
    height: 3,
    borderRadius: 10,
    backgroundColor: Theme.brand.primary,
    alignSelf: "center",
    marginTop: 10,
  },
  wrapper: {
    marginTop: 15,
    flexDirection: "row",
    flexWrap: "wrap",
    alignItems: "flex-start",
    justifyContent: "space-between",
  },
  button: { height: 110, width: "48%", marginBottom: 9 },
  catImage: {
    justifyContent: "center",
    alignItems: "center",
    width: "100%",
    height: "100%",
    flex: 1,
  },
  catName: { color: Theme.custom.white, marginHorizontal: 4, marginVertical: 2 },
})

export default MusicCategory
