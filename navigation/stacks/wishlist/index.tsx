import { createStackNavigator } from "@react-navigation/stack"
import React from "react"

import { WishListScreen } from "@modules/WishListScreen/WishListScreen"
import WishListCategoriesScreen from "@modules/WishListScreen/WishListCategories/WishListCategoriesScreen"
import { ContentView } from "@modules/HomeScreen/ContentView"
import RegionsScreen from "@modules/SpotProfile/Regions/RegionsScreen"
import CitiesScreen from "@modules/SpotProfile/Cities/CitiesScreen"
import SpotProfileScreen from "@modules/SpotProfile/SpotProfileScreen"
import ProvincesScreen from "@modules/SpotProfile/Provinces/ProvincesScreen"
import { NewTrip } from "@modules/WishListScreen/trips/NewTrip/NewTrip"
import { TripScreen } from "@modules/WishListScreen/trips/TripScreen/TripScreen"
import CommunityDetail from "@modules/discover/CommunityDetail"
const Stack = createStackNavigator()

export const WishListStack = () => {
  const forFade = ({ current }) => ({
    cardStyle: {
      opacity: current.progress,
    },
  })
  return (
    <Stack.Navigator>
      <Stack.Screen
        name={"WishListScreen"}
        component={WishListScreen}
        options={{
          headerShown: false,
        }}
      />
      <Stack.Screen
        name={"WishListCategoriesScreen"}
        component={WishListCategoriesScreen}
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
        name={"NewTripScreen"}
        component={NewTrip}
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
        name={"TripScreen"}
        component={TripScreen}
        options={{
          headerShown: false,
        }}
      />
    </Stack.Navigator>
  )
}
