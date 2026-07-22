import React from "react"

import { StyleSheet } from "react-native"
import Theme from "@styles/Theme"
import { Input } from "@components"
import { useLanguageHelper } from "@helpers/LanguageHelper"

interface Props {
  onSubmitText: (text: string) => void
  text: string
  onChangeText: (text: string) => void
}

const MusicSearchInput = ({ onSubmitText, text, onChangeText }: Props) => {
  const { translation } = useLanguageHelper()

  return (
    <Input
      value={text}
      onChangeText={(text) => onChangeText(text)}
      returnKeyType={"search"}
      onSubmitEditing={() => onSubmitText(text)}
      containerStyle={styles.container}
      inputStyle={styles.inputStyle}
      placeholderTextColor={Theme.custom.white}
      placeholder={translation("MUSIC.SEARCH_MUSIC")}
    />
  )
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: "rgba(255, 255, 255, 0.29)",
    marginHorizontal: 34,
    marginBottom: 35,
    marginTop: 20,
    borderColor: Theme.brand.primary,
    borderRadius: 25,
    borderWidth: 1.5,
    height: 41,
  },
  inputStyle: {
    fontSize: 18,
    textAlign: "center",
    color: Theme.custom.white,
    height: 41,
    paddingVertical: 0,
  },
})
export default MusicSearchInput
