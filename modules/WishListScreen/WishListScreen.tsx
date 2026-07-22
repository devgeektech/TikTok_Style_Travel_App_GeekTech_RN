import React, { useState, useEffect } from "react"
import { View, ScrollView, Alert, TouchableOpacity, LogBox } from "react-native"
import { WishListStyles as styles } from "@styles/WishListStyles"
import WishListSearchBar from "./components/WishListSearchBar"
import { Input, SafeAreaa, CachedImage, AppButton } from "@components"
import Theme from "@styles/Theme"
import WishlistList from "./components/WishlistList"
import { AppStatuBar } from "@components/AppStatusBar"
import { useDispatch, useSelector } from "react-redux"
import { wishlistSelectors } from "@redux/wishlist/WishlistSelector"
import { setSearchText, deleteWishlist } from "@redux/wishlist/WishlistActions"
import OverlaySpinner from "react-native-loading-spinner-overlay"
import { useScrollToTop } from "@react-navigation/native"
import WishListHeader from "./components/WishListHeader"
import TripsList from "./components/TripsList"
import { getTrips } from "@redux/trips/TripsActions"
import { tripsSelectors } from "@redux/trips/TripsSelector"
import { useLanguageHelper } from "@helpers/LanguageHelper"
LogBox.ignoreLogs([
  "VirtualizedLists should never be nested", // TODO: Remove when fixed
])
export const WishListScreen = ({ navigation }) => {
  const [selectedFilter, setSelectedFilter] = useState("Search")
  const dispatch = useDispatch()
  const wishlistLoading = useSelector(wishlistSelectors.wishlistLoading)
  const wishlistSearchText = useSelector(wishlistSelectors.wishlistSearchText)
  const ref = React.useRef(null)
  const search = (text: string) => {}
  const [editing, setEditing] = useState(false)
  const tripsLoading = useSelector(tripsSelectors.tripsLoading)
  const tripsList = useSelector(tripsSelectors.tripsList)
  const { translation } = useLanguageHelper()

  useScrollToTop(ref)

  useEffect(() => {
    let focus = navigation.addListener("focus", () => {
      dispatch(getTrips())
    })

    return function cleanUp() {
      focus = null
    }
  }, [])
  const onDeletePress = (item) => {
    Alert.alert(translation("GENERAL.AREYOUSURE"), ``, [
      {
        text: translation("GENERAL.CANCEL"),
        onPress: () => console.log("Cancel Pressed"),
        style: "cancel",
      },
      {
        text: translation("GENERAL.DELETE"),
        onPress: () => dispatch(deleteWishlist(item)),
        style: "destructive",
      },
    ])
  }
  return (
    <SafeAreaa edges={["top"]} style={styles.container}>
      <View style={styles.container}>
        <AppStatuBar />
        <WishListHeader />
        <TouchableOpacity
          style={styles.editButton}
          onPress={() => setEditing(!editing)}
          activeOpacity={0.6}
        >
          {editing ? (
            <AppButton
              onPress={() => {
                setEditing(!editing)
              }}
              btnStyle={styles.saveButton}
              btnTitle={translation("GENERAL.SAVE")}
              textStyle={styles.saveBtnTxt}
            />
          ) : (
            <CachedImage
              source={require("@assets/images/pencil_circle.png")}
              style={styles.pencilImage}
              tintColor={"white"}
            />
          )}
        </TouchableOpacity>
        <ScrollView
          showsVerticalScrollIndicator={false}
          ref={ref}
          keyboardShouldPersistTaps="handled"
        >
          <TripsList trips={tripsList} isEditing={editing} />
          <WishListSearchBar
            selectedFilter={selectedFilter}
            onFilterSelect={(selectedFilter) => setSelectedFilter(selectedFilter)}
          />
          <View style={styles.searchInputView}>
            <Input
              iconName={"search"}
              containerStyle={styles.inputContainerStyle}
              placeholder={translation("MYTRIPS.SEARCH_WISHLIST")}
              onChangeText={(text) => dispatch(setSearchText(text))}
              value={wishlistSearchText}
              onSubmitEditing={() => {
                search(wishlistSearchText)
              }}
              returnKeyType={"done"}
              placeholderTextColor={Theme.custom.filterSearch}
              inputStyle={styles.inputStyle}
              showCloseIcon={true}
              onPressCloseIcon={() => dispatch(setSearchText(""))}
            />
          </View>

          <View style={styles.listView}>
            <WishlistList
              selectedFilter={selectedFilter}
              editing={editing}
              onDeletePress={onDeletePress}
            />
          </View>
        </ScrollView>
      </View>
      <OverlaySpinner color={Theme.ui.appSecondaryColor} visible={tripsLoading} />
    </SafeAreaa>
  )
}
