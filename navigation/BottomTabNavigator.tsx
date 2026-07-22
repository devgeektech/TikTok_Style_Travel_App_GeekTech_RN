import { BottomTab } from "./Components/BottomTab"
import { ProfileStack } from "@navigation/stacks/profile"
import { DiscoverStack } from "@navigation/stacks/discover"
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs"
import React from "react"
import { useSelector, useDispatch } from "react-redux"
import { MediaType, openGallery, uniqueKey } from "@helpers/common"
import { IPostData } from "@redux/posts/IPostTypes"
import { IFileType } from "@helpers/s3_upload"
import { View, ToastAndroid, Platform } from "react-native"
import { routesSelector } from "@redux/route/RoutesSelector"
import { WishListStack } from "@navigation/stacks/wishlist"
import { addPostNewAlbum, newAlbumStart } from "@redux/albums/AlbumsActions"
import { albumSelectors } from "@redux/albums/AlbumsSelectors"
import { getFocusedRouteNameFromRoute } from "@react-navigation/native"
import { FinderStack } from "@navigation/stacks/finder"
import { FinderScreen } from "@modules/FinderScreen/FinderScreen"
import { useLanguageHelper } from "@helpers/LanguageHelper"
import { isIos } from "@helpers/UtilsHelper"
import { launchCamera, launchImageLibrary } from "react-native-image-picker"
import fs, { DocumentDirectoryPath } from "react-native-fs"

const Tab = createBottomTabNavigator()
export const BottomTabNavigator = ({ navigation }) => {
  const newAlbum = useSelector(albumSelectors.newAlbum)
  const bottomRouteName = useSelector(routesSelector.bottomRouteName)
  const albumUploading = useSelector(albumSelectors.albumUploading)
  const dispatch = useDispatch()
  const { translation } = useLanguageHelper()

  const showUploadingAlert = () => {
    alert("You are currently uploading content wait until that is completed")
  }
  return (
    <Tab.Navigator
      screenOptions={{ headerShown: false }}
      tabBar={(props) => <BottomTab {...props} />}
    >
      <Tab.Screen
        name="DiscoverStack"
        component={DiscoverStack}
        options={({ route }) => ({
          headerShown: false,
          tabBarLabel: translation("TABBAR.DISCOVER"),
          tabBarVisible: ((route) => {
            const routeName = getFocusedRouteNameFromRoute(route) ?? ""

            if (routeName === "ContentViewScreen") {
              return false
            }
            if (routeName === "CommunityDetailScreen") {
              return false
            }
            if (routeName === "FullActivityScreen") {
              return false
            }
            if (routeName === "SpotProfileCategoriesScreen") {
              return false
            }

            return true
          })(route),
        })}
        initialParams={{ icon: { name: "ad/home" } }}
      />
      <Tab.Screen
        name="FinderScreen"
        component={FinderScreen}
        options={{
          tabBarLabel: translation("TABBAR.FINDER"),
        }}
        initialParams={{ icon: { name: "ad/find" } }}
      />
      <Tab.Screen
        name="addContent"
        component={View}
        options={{
          tabBarLabel: "Add Content",
        }}
        initialParams={{ isPlus: true }}
        listeners={({ navigation }) => ({
          tabPress: async (e) => {
            if (albumUploading) {
              showUploadingAlert()
            } else {
              if (isIos()) {
                openGallery(MediaType.video, (res, err) => {
                  try {
                    if (err) {
                      console.log("error ", err)
                      return navigation.navigate(bottomRouteName)
                    }

                    if (res?.length && res?.length <= 3) {
                      const _posts: Array<IPostData> = []
                      for (const asset of res) {
                        console.log(asset)
                        const file: IFileType = {
                          uri: asset.path || "",
                          mime: asset.mime || "",
                          duration: asset?.duration || 0,
                          fileSize: asset.size || 0,
                          key: asset.path || "",
                          sourceURL: asset.sourceURL || "",
                        }
                        const __post: IPostData = {
                          description: "",
                          categories: [],
                          location: "",
                          file: file,
                          start: 0,
                          end: asset?.duration / 1000 > 60 ? 60 : asset?.duration / 1000,
                          mute: false,
                          trimmed: asset?.duration / 1000 > 60 ? true : false, // if more than 60 seconds means we need to trim it by default
                          recommendedLocations: [],
                          is_landscape: asset.height < asset.width,
                          filter: "",
                        }
                        _posts.push(__post)
                      }

                      console.log("new album posts ", _posts)

                      dispatch(newAlbumStart())
                      dispatch(addPostNewAlbum(_posts))
                      return navigation.navigate("ContentStack", { screen: "AddUpdateAlbumScreen" })
                    } else {
                      alert(translation("ADDCONTENT.LESSTHANFIVE"))
                      navigation.navigate(bottomRouteName)
                    }
                  } catch (error) {
                    alert(`Error on gallery ${error}`)
                  }
                })
              } else {
                const options = {
                  title: "Video Picker",
                  mediaType: "video",
                  selectionLimit: 3,
                }

                const result = await launchImageLibrary(options)

                const _posts: Array<IPostData> = []

                if (result.assets?.length && result.assets?.length <= 3) {
                  for (const asset of result.assets) {
                    console.log(asset)

                    const extension = `${asset?.type}`.split("/")[1]

                    const destPath = `${fs.TemporaryDirectoryPath}/${uniqueKey()}.${extension}"`
                    await fs.copyFile(asset.uri, destPath)

                    // const destPathFormatted = `file://${destPath}`
                    const destPathFormatted = `${destPath}`

                    const file: IFileType = {
                      uri: destPathFormatted || "",
                      mime: asset.type || "",
                      duration: asset?.duration * 1000 || 0,
                      fileSize: asset.fileSize || 0,
                      key: asset.uri || "",
                      sourceURL: destPathFormatted || "",
                    }
                    const __post: IPostData = {
                      description: "",
                      categories: [],
                      location: "",
                      file: file,
                      start: 0,
                      end: asset?.duration > 60 ? 60 : asset?.duration,
                      mute: false,
                      trimmed: asset?.duration > 60 ? true : false, // if more than 60 seconds means we need to trim it by default
                      recommendedLocations: [],
                      is_landscape: asset.height < asset.width,
                      filter: "",
                    }
                    _posts.push(__post)
                  }

                  console.log("new album posts ", _posts)

                  dispatch(newAlbumStart())
                  dispatch(addPostNewAlbum(_posts))
                  return navigation.navigate("ContentStack", { screen: "AddUpdateAlbumScreen" })
                } else {
                  alert(translation("ADDCONTENT.LESSTHANFIVE"))
                  navigation.navigate(bottomRouteName)
                }
              }
            }
          },
          focus: (e) => {
            if (albumUploading) {
              return navigation.navigate(bottomRouteName)
            } else {
              if (!newAlbum?.posts?.length) {
                if (bottomRouteName === "addContent") return navigation.goBack()
                else return navigation.navigate(bottomRouteName)
              }
            }
          },
        })}
      />
      <Tab.Screen
        options={({ route }) => ({
          headerShown: false,
          tabBarLabel: translation("TABBAR.MYTRIPS"),
          tabBarVisible: ((route) => {
            const routeName = getFocusedRouteNameFromRoute(route) ?? ""

            if (
              routeName === "ContentViewScreen" ||
              routeName === "WishListCategoriesScreen" ||
              routeName === "TripScreen"
            ) {
              return false
            }
            if (routeName === "CommunityDetailScreen") {
              return false
            }

            return true
          })(route),
        })}
        name="WishListStack"
        component={WishListStack}
      />
      <Tab.Screen
        name="ProfileStack"
        component={ProfileStack}
        options={({ route }) => ({
          headerShown: false,
          tabBarLabel: translation("TABBAR.PROFILE"),
          tabBarVisible: ((route) => {
            const routeName = getFocusedRouteNameFromRoute(route) ?? ""

            if (routeName === "ContentViewScreen") {
              return false
            }
            if (routeName === "CommunityDetailScreen") {
              return false
            }
            if (routeName === "FullActivityScreen") {
              return false
            }

            return true
          })(route),
        })}
        initialParams={{
          stack: "profile",
        }}
      />
    </Tab.Navigator>
  )
}
