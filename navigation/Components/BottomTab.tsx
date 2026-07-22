import { AppIcon, AppImage } from "@components"
import Theme from "@styles/Theme"
import { getHeight, getSize, getWidth } from "@styles/responsive"
import React from "react"
import { View, Text, StyleSheet, TouchableOpacity } from "react-native"
import { useDispatch, useSelector } from "react-redux"
import { setBottomRoute } from "@redux/route/RouteAction"
import { UserSelector } from "@redux/user/UserSelector"
import { CachedImage } from "@components"

export const BottomTab = ({ state, descriptors, navigation }) => {
  const currentUser = useSelector(UserSelector.currentUser)
  const focusedOptions = descriptors[state.routes[state.index].key].options
  if (focusedOptions.tabBarVisible === false) {
    return null
  }

  const dispatch = useDispatch()

  const renderPlus = () => {
    return (
      <View style={styles.plusContainer}>
        <AppIcon
          icon={{
            name: "ad/plus",
            color: Theme.ui.primaryButtonColor,
          }}
        />
      </View>
    )
  }

  return (
    <View style={styles.container}>
      {state.routes.map((route, index) => {
        const { options } = descriptors[route.key]
        const label =
          options.tabBarLabel !== undefined
            ? options.tabBarLabel
            : options.title !== undefined
            ? options.title
            : route.name

        const isFocused = state.index === index

        const onPress = () => {
          const event = navigation.emit({
            type: "tabPress",
            target: route.key,
            canPreventDefault: true,
          })

          if (route.name !== "addContent") {
            dispatch(
              setBottomRoute({
                routeName: route.name,
              }),
            )
          }

          if (!isFocused && !event.defaultPrevented) {
            // The `merge: true` option makes sure that the params inside the tab screen are preserved
            navigation.navigate({ name: route.name, merge: true })
          }
        }

        return (
          <TouchableOpacity key={index} onPress={onPress} style={styles.btn} activeOpacity={1}>
            {route?.params?.isPlus ? (
              renderPlus()
            ) : (
              <>
                {route?.params?.stack == "profile" ? (
                  <AppImage
                    source={{
                      uri: currentUser?.thumbnail,
                    }}
                    style={[
                      styles.profileImg,
                      { borderColor: isFocused ? Theme.brand.primary : Theme.ui.bottomTabIcon },
                    ]}
                  />
                ) : route?.params?.icon ? (
                  <AppIcon
                    icon={{
                      color: isFocused ? Theme.brand.primary : Theme.ui.bottomTabIcon,
                      style: styles.icon,
                      ...route?.params?.icon,
                    }}
                  />
                ) : route?.params?.images !== null ? (
                  <CachedImage
                    source={require("@assets/images/globeUnSelected.png")}
                    tintColor={isFocused ? Theme.brand.primary : Theme.ui.bottomTabIcon}
                    style={{ width: 25, height: 25, marginBottom: 5 }}
                  />
                ) : (
                  <></>
                )}

                <Text style={{ color: isFocused ? Theme.brand.primary : Theme.ui.bottomTabIcon }}>
                  {label}
                </Text>
              </>
            )}
          </TouchableOpacity>
        )
      })}
    </View>
  )
}
const styles = StyleSheet.create({
  container: {
    height: getHeight(12),
    flexDirection: "row",
    justifyContent: "space-evenly",
    borderTopWidth: 1,
    borderTopColor: Theme.ui.borderColor,
    backgroundColor: Theme.ui.backgroundWhite,
  },
  btn: {
    width: "20%",
    justifyContent: "center",
    alignItems: "center",
    marginBottom: getHeight(2),
    borderRadius: 10,
    backgroundColor: "transparent",
  },
  icon: { marginBottom: getHeight(1) },
  plusContainer: {
    borderWidth: 1,
    borderColor: Theme.ui.primaryButtonColor,
    paddingHorizontal: getWidth(7),
    borderRadius: 30,
    paddingVertical: getWidth(3),
  },
  profileImg: {
    height: getSize(32),
    width: getSize(32),
    borderRadius: 180,
    borderWidth: 1.5,
  },
})
