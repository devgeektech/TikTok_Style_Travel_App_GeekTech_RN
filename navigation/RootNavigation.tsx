import { BottomTabNavigator } from "./BottomTabNavigator"
import { navigationRef } from "./NavigationService"
import { SettingStack } from "./stacks/setting"
import OtherUser from "@modules/Profile/OtherUser"
import { AuthScreen } from "@modules/auth"
import { AppIntro } from "@modules/auth/AppIntroslider"
import { WelcomePage } from "@modules/auth/WelcomePage"
import { NavigationContainer } from "@react-navigation/native"
import { createStackNavigator } from "@react-navigation/stack"
import Theme from "@styles/Theme"
import React from "react"
import { SafeAreaProvider } from "react-native-safe-area-context"
import { ContentStack } from "./stacks/content"
import NotificationScreen from "@modules/Notification/NotificationScreen"
import { View } from "react-native"
import { ContentView } from "@modules/HomeScreen/ContentView"
import FollowersFollowings from "@modules/Profile/FollowersFollowings/FollowersFollowings"
import Passport from "@modules/Profile/Passport/Passport"
import VisitedCountries from "@modules/Profile/Passport/VisitedCountries"
import PdfScreen from "@modules/PdfScreen/PdfScreen"
import MyPassport from "@modules/Profile/Passport/myPassport"
import CommunityDetail from "@modules/discover/CommunityDetail"
import { TripScreen } from "@modules/WishListScreen/trips/TripScreen/TripScreen"
import { NewTrip } from "@modules/WishListScreen/trips/NewTrip/NewTrip"
import UpdateVersion from "@modules/UpdateVersion/UpdateVersion"

const Stack = createStackNavigator()

export const headerTabStyle = {
  backgroundColor: Theme.navigation.topNavigationBarBackground,
  shadowOpacity: 0,
  shadowOffset: {
    height: 0,
    width: 0,
  },
  elevation: 0,
}
const deepLinksConfig = {
  screens: {
    BottomTabNavigator: {
      initialRouteName: "discoverStack",
      screens: {
        DiscoverStack: "discoverStack",
        FinderScreen: "finderScreen",
        addContent: "addContent",
        WishlistScreen: "WishlistScreen",
      },
    },
  },
}
const linking = {
  prefixes: ["beder://", "https://app.beder.com"],
  config: deepLinksConfig,
}
export const RootNavigation = () => {
  const forFade = ({ current }) => ({
    cardStyle: {
      opacity: current.progress,
    },
  })
  return (
    <SafeAreaProvider>
      <NavigationContainer ref={navigationRef} linking={linking} fallback={<View />}>
        <Stack.Navigator screenOptions={{ headerShown: false }}>
          <Stack.Screen name="AuthScreen" component={AuthScreen} />
          <Stack.Screen
            options={{ gestureEnabled: false }}
            name="BottomTabNavigator"
            component={BottomTabNavigator}
          />
          <Stack.Screen name="AppIntroScreen" component={AppIntro} />
          <Stack.Screen name="WelcomeScreen" component={WelcomePage} />
          <Stack.Screen name="SettingStack" component={SettingStack} />
          <Stack.Screen name="OtherUserScreen" component={OtherUser} />
          <Stack.Screen name="ContentStack" component={ContentStack} />
          <Stack.Screen name="Notifications" component={NotificationScreen} />
          <Stack.Screen
            name="PdfScreen"
            component={PdfScreen}
            options={({ route }) => ({
              title: route?.params?.title,
              headerShown: true,
              headerTitleAlign: "center",
              headerBackTitleVisible: false,
              headerTintColor: Theme.ui.secondaryCta,
            })}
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
            name={"FollowersFollowingsScreen"}
            component={FollowersFollowings}
            options={{
              headerShown: false,
            }}
          />
          <Stack.Screen
            name={"PassportScreen"}
            component={Passport}
            options={{
              headerShown: false,
            }}
          />
          <Stack.Screen
            name={"VisitedCountriesScreen"}
            component={VisitedCountries}
            options={{
              headerShown: false,
            }}
          />
          <Stack.Screen
            name={"MyPassport"}
            component={MyPassport}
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
          <Stack.Screen
            name={"EditTripScreen"}
            component={NewTrip}
            options={{
              headerShown: false,
            }}
          />
          <Stack.Screen name="UpdateVersion" component={UpdateVersion} />
        </Stack.Navigator>
      </NavigationContainer>
    </SafeAreaProvider>
  )
}
