import { createStackNavigator } from "@react-navigation/stack"
import Theme from "@styles/Theme"
import React from "react"
import FinderCategories from "@modules/FinderScreen/FinderCategories"
import FinderAirports from "@modules/FinderScreen/FinderAirports"
import FinderDates from "@modules/FinderScreen/FinderDates"
import { FinderSuggestions } from "@modules/FinderScreen/FinderSuggestions"
const Stack = createStackNavigator()

export const FinderStack = () => {
  return (
    <Stack.Navigator
      screenOptions={{
        headerTitleAlign: "center",
        headerBackTitleVisible: false,
        headerTintColor: Theme.ui.secondaryCta,
      }}
    >
      <Stack.Screen
        name={"FinderCategoriesScreen"}
        component={FinderCategories}
        options={{
          headerShown: false,
        }}
      />
      <Stack.Screen
        name={"FinderAirportsScreen"}
        component={FinderAirports}
        options={{
          headerShown: false,
        }}
      />
      <Stack.Screen
        name={"FinderDatesScreen"}
        component={FinderDates}
        options={{
          headerShown: false,
        }}
      />
      <Stack.Screen
        name={"FinderSuggestions"}
        component={FinderSuggestions}
        options={{
          headerShown: false,
        }}
      />
    </Stack.Navigator>
  )
}
