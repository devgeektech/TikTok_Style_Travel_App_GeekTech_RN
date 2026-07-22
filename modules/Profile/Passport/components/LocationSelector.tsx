import React from "react"
import { PassportStyles as styles } from "@styles/PassportStyles"
import { GooglePlacesAutocomplete } from "react-native-google-places-autocomplete"
navigator.geolocation = require("@react-native-community/geolocation")

import { CONSTANTS } from "@helpers/constant"
import { useLanguageHelper } from "@helpers/LanguageHelper"
import { useSelector } from "react-redux"
import { UserSelector } from "@redux/user/UserSelector"

const LocationSelector = ({ handleSelection }: any) => {
  const { translation } = useLanguageHelper()
  const language = useSelector(UserSelector.userLanguage)

  return (
    <GooglePlacesAutocomplete
      styles={{
        textInput: styles.locationInput,
        container: styles.locationContainer,
        listView: styles.listView,
        separator: { display: "none" },
      }}
      placeholder={translation("PASSPORT.ADD_DESTINATIONS")}
      minLength={3}
      disableScroll={true}
      listViewDisplayed={false}
      fetchDetails={true}
      keyboardShouldPersistTaps="handled"
      renderDescription={(row) => row.description}
      onPress={(data, details = null) => {
        if (details?.geometry?.location) {
          const location = details?.geometry?.location
          handleSelection(data)
        }
      }}
      query={{
        key: CONSTANTS.ENV_VAR.GOOGLE_PLACES_API,
        language: language,
      }}
      onFail={(error) => alert(error)}
      currentLocationLabel="Current location"
      nearbyPlacesAPI="GooglePlacesSearch"
      GooglePlacesSearchQuery={{
        rankby: "distance",
      }}
      GooglePlacesDetailsQuery={{
        fields: "geometry",
      }}
      filterReverseGeocodingByTypes={[
        "locality",
        "food",
        "health",
        "street_address",
        "sublocality_level_3",
        "administrative_area_level_3",
        "country",
        "health",
        "street_number",
      ]}
      fetchDetails={true}
      debounce={200}
    />
  )
}

export default LocationSelector
