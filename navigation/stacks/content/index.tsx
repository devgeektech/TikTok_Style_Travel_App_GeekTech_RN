import React from "react"

import { createStackNavigator } from "@react-navigation/stack"
import Theme from "@styles/Theme"
import AddEditAlbum from "@modules/AddContent/AddEditAlbum"
import AddToAlbum from "@modules/AddContent/AddToAlbum"
import EditVideoScreen from "@modules/AddContent/EditVideoScreen/EditVideoScreen"
import AddContentScreen from "@modules/AddContent/AddContentScreen/AddContentScreen"
import AddContentSuccessScreen from "@modules/AddContent/AddContentSuccess/AddContentSuccessScreen"

const Stack = createStackNavigator()

export const ContentStack = () => {
  return (
    <Stack.Navigator
      screenOptions={{
        headerTitleAlign: "center",
        headerBackTitleVisible: false,
        headerTintColor: Theme.ui.secondaryCta,
      }}
    >
      <Stack.Screen
        name={"AddUpdateAlbumScreen"}
        component={AddEditAlbum}
        options={{
          headerShown: false,
        }}
      />
      <Stack.Screen
        name={"UpdateAlbumScreen"}
        component={AddToAlbum}
        options={{
          headerShown: false,
        }}
      />
      <Stack.Screen
        name={"CreateContentScreen"}
        component={AddContentScreen}
        options={{
          headerShown: false,
        }}
      />
      <Stack.Screen
        name={"AddContentSuccessScreen"}
        component={AddContentSuccessScreen}
        options={{
          headerShown: false,
          gestureEnabled: false,
        }}
      />
      <Stack.Screen
        name={"EditVideoScreen"}
        component={EditVideoScreen}
        options={{
          headerShown: false,
        }}
      />
    </Stack.Navigator>
  )
}
