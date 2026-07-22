import React from "react"
import { TabBar } from "react-native-tab-view"

import { Label18Bold } from "@components/Text"
import Theme from "@styles/Theme"
import { TouchableOpacity } from "react-native-gesture-handler"
import { DiscoverTabStyles } from "@styles/DiscoverTabStyles"

export const CustomTabbar = (props: any) => {
  return (
    <TabBar
      {...props}
      activeColor={Theme.custom.black}
      style={DiscoverTabStyles.container}
      indicatorStyle={DiscoverTabStyles.tabIndicator}
      renderTabBarItem={({ route, onPress, activeColor, inactiveColor, navigationState, key }) => (
        <TouchableOpacity onPress={onPress} style={DiscoverTabStyles.tabButton} key={key}>
          <Label18Bold
            style={[
              DiscoverTabStyles.tabBtnLabel,
              {
                color:
                  navigationState.routes[navigationState.index].title === route.title
                    ? activeColor
                    : inactiveColor,
              },
            ]}
          >
            {route.title}
          </Label18Bold>
        </TouchableOpacity>
      )}
      layout={props?.layout}
      inactiveColor={Theme.text.labelGrey2}
    />
  )
}
