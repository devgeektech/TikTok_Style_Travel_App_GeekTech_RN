import { BackgroundImage } from "@components"
import { AppButton } from "@components/AppButton"
import { Heading1, Heading3, Heading5 } from "@components/Text"
import { albumSelectors } from "@redux/albums/AlbumsSelectors"
import Theme from "@styles/Theme"
import React from "react"
import { ActivityIndicator, Dimensions, View, BackHandler } from "react-native"
import * as Progress from "react-native-progress"
import { useSelector } from "react-redux"
import { useFocusEffect } from "@react-navigation/core"
import { useLanguageHelper } from "@helpers/LanguageHelper"
const { width } = Dimensions.get("window")

interface Props {
  navigation: any
}

const AddContentSuccessScreen = ({ navigation }: Props) => {
  const { current, total, title } = useSelector(albumSelectors.albumUploadProgress)
  const buttonEnabled = useSelector(albumSelectors.buttonEnabled)
  const { translation } = useLanguageHelper()

  useFocusEffect(
    React.useCallback(() => {
      const onBackPress = () => {
        navigation.navigate("DiscoverScreen")
        return true
      }

      BackHandler.addEventListener("hardwareBackPress", onBackPress)

      return () => BackHandler.removeEventListener("hardwareBackPress", onBackPress)
    }, []),
  )

  return (
    <BackgroundImage
      style={{ width: "100%", height: "100%" }}
      source={require("@assets/handgreat.png")}
    >
      <View style={{ alignItems: "center", justifyContent: "flex-end", flex: 1 }}>
        <Heading1
          style={{
            color: Theme.text.brandTitle,
            fontFamily: "RobotoCondensed-Bold",
            fontSize: 50,
            textAlign: "center",
          }}
        >
          {translation("ADDCONTENT.POST_UPLOADING")}
        </Heading1>
        <Heading3
          style={{
            color: Theme.text.labelWhite,
            textAlign: "center",
            marginTop: 20,
            fontFamily: "RobotoCondensed-Bold",
          }}
        >
          {translation("ADDCONTENT.POST_UPLOADING_DESCRIPTION")}
        </Heading3>
        <View style={{ marginVertical: 50 }}>
          {buttonEnabled ? (
            <AppButton
              onPress={() => {
                navigation.navigate("DiscoverScreen")
              }}
              btnStyle={{ paddingVertical: 10, paddingHorizontal: 30 }}
              btnTitle={"GREAT"}
            />
          ) : (
            <ActivityIndicator size="large" color={Theme.brand.primary} />
          )}
        </View>
      </View>
    </BackgroundImage>
  )
}

export default AddContentSuccessScreen
