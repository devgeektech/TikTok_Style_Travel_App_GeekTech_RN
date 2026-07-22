import { useLanguageHelper } from "@helpers/LanguageHelper"
import React, { useState } from "react"
import { Platform, useWindowDimensions, View } from "react-native"
import { TabView, SceneMap } from "react-native-tab-view"
import { CustomTabbar } from "./components/CustomTabbar"
import { Destination } from "./components/Destination"
import { Travellers } from "./components/Travellers"

export const SearchedTabs = ({ resetFields }) => {
  const layout = useWindowDimensions()
  const { translation } = useLanguageHelper()

  const renderScene = ({ route }) => {
    switch (route.key) {
      case "destination":
        return <Destination resetFields={resetFields} />
      case "travellers":
        return <Travellers resetFields={resetFields} />
      default:
        return null
    }
  }

  const [index, setIndex] = useState(0)
  const [routes] = useState([
    { key: "destination", title: translation("HOME.DESTINATIONS") },
    { key: "travellers", title: translation("HOME.TRAVELLERS") },
  ])

  return (
    <View
      style={{
        flex: 1,
        width: layout.width,
        height: layout.height - (Platform.OS === "ios" ? 270 : 230),
      }}
    >
      <TabView
        navigationState={{ index, routes }}
        renderScene={renderScene}
        onIndexChange={setIndex}
        keyboardDismissMode={Platform.OS === "ios" ? "on-drag" : "none"}
        initialLayout={{ width: layout.width }}
        renderTabBar={(props) => <CustomTabbar {...props} />}
        lazy={false}
      />
    </View>
  )
}
