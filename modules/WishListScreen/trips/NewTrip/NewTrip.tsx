import React, { useState, useEffect } from "react"
import { View, LogBox, Platform, Alert, Dimensions } from "react-native"
import { TripsStyles as styles } from "@styles/TripsStyles"
import { Input, SafeAreaa } from "@components"
import Theme from "@styles/Theme"
import { AppStatuBar } from "@components/AppStatusBar"
import { useDispatch, useSelector } from "react-redux"
import OverlaySpinner from "react-native-loading-spinner-overlay"
LogBox.ignoreLogs([
  "VirtualizedLists should never be nested", // TODO: Remove when fixed
])
import dynamicLinks from "@react-native-firebase/dynamic-links"
import Clipboard from "@react-native-clipboard/clipboard"
import { useScrollToTop } from "@react-navigation/native"
import NewTripHeader from "./components/NewTripHeader"
import Headline from "./components/Headline"
import GoingWith from "./components/GoingWith"

navigator.geolocation = require("@react-native-community/geolocation")
import PlacesList from "./components/PlacesList"
import NewTripTravellers from "./components/NewTripTravellers"
import Button from "../../../FinderScreen/components/Button"
import { KeyboardAwareScrollView } from "react-native-keyboard-aware-scroll-view"
import { tripsSelectors } from "@redux/trips/TripsSelector"
import {
  createTrip,
  updateTrip,
  getDestinations,
  reSetDestinations,
} from "@redux/trips/TripsActions"
import { UserSelector } from "@redux/user/UserSelector"
const { width } = Dimensions.get("window")

import TripPlacesComponent from "./components/TripPlacesComponent"
import PartnerComponent from "./components/PartnerComponent"
import Toast from "react-native-root-toast"
import { useLanguageHelper } from "@helpers/LanguageHelper"
import { useAmplitude } from "@hooks/useAmplitude"

export const NewTrip = ({ navigation: { navigate }, route }) => {
  const ref = React.useRef(null)
  const [name, setName] = useState("")
  const [userName, setUserName] = useState("")
  const [goingWith, setGoingWith] = useState(-1)
  const [whereGoing, setWhereGoing] = useState("")
  const [places, setPlaces] = useState([])
  const [travellers, setTravellers] = useState([])
  const loading = useSelector(tripsSelectors.tripsLoading)
  const currentTrip = useSelector(tripsSelectors.currentTrip)
  const [toast, setToast] = useState()
  const dispatch = useDispatch()
  const { params } = route
  const [searchText, setSearchText] = useState("")
  const currentUser = useSelector(UserSelector.currentUser)
  const [isCreator, setIsCreator] = useState(false)
  const [forUpdate, setForUpdate] = useState(false)
  const [googleInputFocused, setGoogleInputFocused] = useState(false)
  const destinationLoading = useSelector(tripsSelectors.destinationsLoading)
  const { translation } = useLanguageHelper()
  const language = useSelector(UserSelector.userLanguage)
  const [ampInstance] = useAmplitude()

  let interval

  useScrollToTop(ref)

  useEffect(() => {
    checkForUpdate()
  }, [])
  const setStartDate = (date, index) => {
    let oldPlaces = [...places]
    oldPlaces[index].startDate = date
    setPlaces(oldPlaces)
  }
  const setEndDate = (date, index) => {
    let oldPlaces = [...places]
    oldPlaces[index].endDate = date
    setPlaces(oldPlaces)
  }

  const removePlace = (index) => {
    let updatedPlaces = [...places]
    updatedPlaces.splice(index, 1)
    setPlaces(updatedPlaces)
  }
  const removeTraveller = (traveller) => {
    const filteredTravellers = travellers.filter((obj) => obj.user_id !== traveller.user_id)
    setTravellers(filteredTravellers)
  }
  const checkPlacesDatesAdded = () => {
    let valid = true
    places.forEach((item) => {
      if (item?.startDate == "" || item?.endDate == "") {
        valid = false
      }
    })
    return valid
  }
  const checkDisabled = () => {
    if (name.length == 0) {
      return true
    } else if (goingWith == -1) {
      return true
    } else if (places.length == 0) {
      return true
    }
    // else if (checkPlacesDatesAdded() == false) {
    //   return true
    // }
    else {
      return false
    }
  }

  const onSavePress = () => {
    if (params?.update == true) {
      let requestObject = {
        places,
        name,
        goingWith,
        travellers,
        trip_id: currentTrip?.trip_id,
        creator_id: currentTrip?.user_id,
      }
      dispatch(updateTrip({ requestObject: requestObject }))
      console.log("object for update ", requestObject)
    } else {
      let requestObject = {
        places,
        name,
        goingWith,
        travellers,
      }
      console.log("create request ", requestObject)

      dispatch(createTrip({ requestObject: requestObject }))

      ampInstance.logEvent("TRIP_CREATED", {
        user_id: currentUser.user_id,
        username: currentUser.username,
        event_trigger_from: "New trip",
        data: {
          trip: currentTrip?.trip_id,
          going_with: goingWith,
          places: places,
        },
      })
    }
  }

  const checkForUpdate = () => {
    if (params?.update == true) {
      setForUpdate(true)
      setName(currentTrip?.name)
      setGoingWith(currentTrip?.going_with)
      let oldTravellers = []
      currentTrip?.trip_partners?.forEach((i) => {
        oldTravellers.push(i?.User)
      })
      setTravellers(oldTravellers)
      let oldPlaces = []
      currentTrip?.trip_destinations.forEach((i) => {
        let place = { ...i.place }
        place.startDate = i.start_date
        place.endDate = i.end_date
        oldPlaces.push(place)
      })
      setPlaces(oldPlaces)
      setIsCreator(currentTrip?.user_id == currentUser?.user_id)
    }
  }

  const onLinkPress = async () => {
    try {
      const linkUrl = `https://beder.app?tripId=${currentTrip?.trip_id}&apn=app.beder&isi=1609301338&ibi=org.reactjs.native.example.BederApp`
      const link = await dynamicLinks().buildShortLink(
        {
          link: linkUrl,
          domainUriPrefix: "https://bederapp.page.link",
          android: {
            packageName: "com.bederapp",
          },
        },
        "SHORT",
      )
      Clipboard.setString(link)
      showToast()
    } catch (err) {
      console.log("error > ", err)
    }
  }
  const showToast = () => {
    if (toast && toast !== undefined && toast !== null) {
      toast?.destroy()
    }
    let newToast = Toast.show("Link has been copied to the clipboard", {
      position: Toast.positions.BOTTOM,
      onPress: () => {},
      onHidden: () => {
        toast?.destroy()
        setToast(null)
      },
    })
    setToast(newToast)
  }

  const onRemoveTraveller = (t) => {
    if (getDisableValue() == true) {
      Alert.alert(`Do you want to delete this traveler from the trip?`, ``, [
        {
          text: "No",
          onPress: () => console.log("Cancel Pressed"),
          style: "cancel",
        },
        {
          text: "Yes",
          onPress: () => removeTraveller(t),
          style: "destructive",
        },
      ])
    }
  }
  const getDisableValue = () => {
    let result = false
    if (params?.update == true) {
      if (isCreator == true) {
        result = true
      } else {
        result = false
      }
    } else {
      result = true
    }

    return result
  }

  const onSearchDestination = (text) => {
    setWhereGoing(text)
    if (text !== "" && text?.length >= 3) {
      if (interval) {
        clearTimeout(interval)
      }
      interval = setTimeout(() => {
        dispatch(getDestinations({ searchText: text, language }))
      }, 500)
    } else {
    }
  }

  return (
    <SafeAreaa edges={["top"]} style={{ flex: 1, backgroundColor: Theme.custom.black }}>
      <AppStatuBar barStyle={"light-content"} />
      <View style={{ flex: 1, backgroundColor: Theme.custom.white }}>
        <NewTripHeader
          title={params?.update ? translation("NEWTRIP.EDITTRIP") : translation("NEWTRIP.NEWTRIP")}
        />
        <KeyboardAwareScrollView
          keyboardShouldPersistTaps="handled"
          showsVerticalScrollIndicator={false}
          enableOnAndroid={true}
          extraHeight={Platform.OS === "android" ? 160 : 0}
          extraScrollHeight={Platform.OS === "android" ? 160 : 0}
        >
          <Headline text1={translation("NEWTRIP.NAME_OF_THE_TRIP")} />
          <Input
            value={name}
            onChangeText={(text) => setName(text)}
            placeholder={translation("NEWTRIP.WRITE_TRIP_NAME")}
            containerStyle={styles.containerStyle}
            focusedStyle={styles.selectedBorder}
            inputStyle={{ height: 40, fontSize: 14, paddingVertical: 0 }}
            returnKeyType="done"
            showBorderStyleIfValue={true}
            editable={getDisableValue()}
            selectTextOnFocus={getDisableValue()}
          />
          <GoingWith
            selected={goingWith}
            setSelected={(id) => {
              if (getDisableValue()) {
                setGoingWith(id)
              }
            }}
          />
          <TripPlacesComponent
            whereGoing={whereGoing}
            onSearchDestination={(text) => onSearchDestination(text)}
            places={places}
            onPressPlace={(item) => {
              let place = {
                ...item,
                startDate: "",
                endDate: "",
              }

              places.push(place)
              setGoogleInputFocused(false)
              setWhereGoing("")
              dispatch(reSetDestinations())
            }}
          />

          <PlacesList
            places={places}
            removePlace={(place) => {
              removePlace(place)
            }}
            onStartDateSelect={(date, index) => setStartDate(date, index)}
            onEndDateSelect={(date, index) => setEndDate(date, index)}
          />

          <PartnerComponent
            searchText={searchText}
            onChangeSearchText={(text) => setSearchText(text)}
            onLinkPress={onLinkPress}
            travellers={travellers}
            onClickTraveller={(t) => {
              let updatedTravellers = [...travellers, t]
              setTravellers(updatedTravellers)
              setSearchText("")
            }}
            params={params}
          />
          <NewTripTravellers travellers={travellers} onRemove={(t) => onRemoveTraveller(t)} />
          <Button
            selected={checkDisabled() == false}
            onPress={() => {
              onSavePress()
            }}
            disabled={checkDisabled()}
            text={translation("GENERAL.SAVECHANGES")}
            buttonStyle={{ marginVertical: 20 }}
          />
        </KeyboardAwareScrollView>
      </View>
      <OverlaySpinner color={Theme.ui.appSecondaryColor} visible={loading} />
    </SafeAreaa>
  )
}
