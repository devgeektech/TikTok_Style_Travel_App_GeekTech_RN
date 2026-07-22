import { createStackNavigator } from "@react-navigation/stack"
import Theme from "@styles/Theme"
import React from "react"
import DiscoverScreen from "@modules/discover/DiscoverScreen"
import { ContentView } from "@modules/HomeScreen/ContentView"
import RegionsScreen from "@modules/SpotProfile/Regions/RegionsScreen"
import CitiesScreen from "@modules/SpotProfile/Cities/CitiesScreen"
import SpotProfileScreen from "@modules/SpotProfile/SpotProfileScreen"
import ProvincesScreen from "@modules/SpotProfile/Provinces/ProvincesScreen"
import OtherUser from "@modules/Profile/OtherUser"
import FollowersFollowings from "@modules/Profile/FollowersFollowings/FollowersFollowings"
import CommunityDetail from "@modules/discover/CommunityDetail"
import SpotProfileCategoriesScreen from "@modules/SpotProfile/SpotProfileCategoriesScreen"
import FullActivityScreen from "@modules/discover/FullActivityScreen"
const Stack = createStackNavigator()

export const DiscoverStack = () => {
  const forFade = ({ current }) => ({
    cardStyle: {
      opacity: current.progress,
    },
  })
  return (
    <Stack.Navigator
      screenOptions={{
        headerTitleAlign: "center",
        headerBackTitleVisible: false,
        headerTintColor: Theme.ui.secondaryCta,
      }}
    >
      <Stack.Screen
        name={"DiscoverScreen"}
        component={DiscoverScreen}
        options={{
          headerShown: false,
        }}
      />
      <Stack.Screen
        name={"ContentViewScreen"}
        component={ContentView}
        options={{
          headerShown: false,
          cardStyleInterpolator: forFade,
        }}
      />
      <Stack.Screen
        name={"RegionsScreen"}
        component={RegionsScreen}
        options={{
          headerShown: false,
        }}
      />
      <Stack.Screen
        name={"OtherUserScreen"}
        component={OtherUser}
        options={{
          headerShown: false,
        }}
      />
      <Stack.Screen
        name={"FollowersFollowingsScreen"}
        component={FollowersFollowings}
        options={{
          headerShown: false,
        }}
      />
      <Stack.Screen
        name={"CitiesScreen"}
        component={CitiesScreen}
        options={{
          headerShown: false,
        }}
      />
      <Stack.Screen
        name={"ProvinceScreen"}
        component={ProvincesScreen}
        options={{
          headerShown: false,
        }}
      />
      <Stack.Screen
        name={"SpotProfileScreen"}
        component={SpotProfileScreen}
        options={{
          headerShown: false,
        }}
      />
      <Stack.Screen
        name={"SpotProfileCategoriesScreen"}
        component={SpotProfileCategoriesScreen}
        options={{
          headerShown: false,
        }}
      />
      <Stack.Screen
        name={"CommunityDetailScreen"}
        component={CommunityDetail}
        options={{
          headerShown: false,
          cardStyleInterpolator: forFade,
        }}
      />
      <Stack.Screen
        name={"FullActivityScreen"}
        component={FullActivityScreen}
        options={{
          headerShown: false,
        }}
      />
    </Stack.Navigator>
  )
}
