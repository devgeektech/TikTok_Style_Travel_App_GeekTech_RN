import { ContentView } from "@modules/HomeScreen/ContentView"
import { ProfileScreen } from "@modules/Profile/ProfileScreen"
import OtherUser from "@modules/Profile/OtherUser"
import FollowersFollowings from "@modules/Profile/FollowersFollowings/FollowersFollowings"
import { createStackNavigator } from "@react-navigation/stack"
import Theme from "@styles/Theme"
import React from "react"
import RegionsScreen from "@modules/SpotProfile/Regions/RegionsScreen"
import CitiesScreen from "@modules/SpotProfile/Cities/CitiesScreen"
import SpotProfileScreen from "@modules/SpotProfile/SpotProfileScreen"
import ProvincesScreen from "@modules/SpotProfile/Provinces/ProvincesScreen"
import CommunityDetail from "@modules/discover/CommunityDetail"
import FullActivityScreen from "@modules/discover/FullActivityScreen"
const Stack = createStackNavigator()

export const ProfileStack = () => {
  const forFade = ({ current }) => ({
    cardStyle: {
      opacity: current.progress,
    },
  })
  // const forFade = ({ current, next }) => {
  //   const opacity = Animated.add(current.progress, next ? next.progress : 0).interpolate({
  //     inputRange: [0, 1, 2],
  //     outputRange: [2, 1, 0],
  //   })
  //
  //   return {
  //     leftButtonStyle: { opacity },
  //     rightButtonStyle: { opacity },
  //     titleStyle: { opacity },
  //     backgroundStyle: { opacity },
  //   }
  // }

  const config = {
    animation: "timing",
    // config: {
    //     scaleX:1000
    // }
  }

  return (
    <Stack.Navigator
      screenOptions={{
        headerTitleAlign: "center",
        headerBackTitleVisible: false,
        headerTintColor: Theme.ui.secondaryCta,
      }}
    >
      <Stack.Screen
        name={"ProfileScreen"}
        component={ProfileScreen}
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
        name={"ContentViewScreen"}
        component={ContentView}
        options={({ route }) => ({
          headerShown: false,
          cardStyleInterpolator: forFade,
        })}
      />
      <Stack.Screen
        name={"FollowersFollowingsScreen"}
        component={FollowersFollowings}
        options={{
          headerShown: false,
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
