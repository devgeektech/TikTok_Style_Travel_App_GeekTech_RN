import React from "react"
import { View, LogBox, Keyboard } from "react-native"
import { TripsStyles as styles } from "@styles/TripsStyles"
import { Input } from "@components"

LogBox.ignoreLogs([
  "VirtualizedLists should never be nested", // TODO: Remove when fixed
])

import Headline from "./Headline"
navigator.geolocation = require("@react-native-community/geolocation")

import UsersList from "./UsersList"
import { useLanguageHelper } from "@helpers/LanguageHelper"

interface Props {
  params: any
  onLinkPress: () => void
  searchText: string
  onChangeSearchText: (text: string) => void
  travellers: any
  onClickTraveller: (t: any) => void
}

const PartnerComponent = ({
  params,
  onLinkPress,
  searchText,
  onChangeSearchText,
  travellers = [],
  onClickTraveller,
}: Props) => {
  const { translation } = useLanguageHelper()

  return (
    <View>
      <View>
        <Headline
          text1={translation("NEWTRIP.TAG_YOUR_PARTNER_TRIP")}
          style={{ marginTop: 7 }}
          showLinkButton={params?.update == true ? true : false}
          onLinkPress={onLinkPress}
        />
        <Input
          value={searchText}
          onChangeText={onChangeSearchText}
          placeholder={translation("NEWTRIP.ADD_USER_PROFILE")}
          containerStyle={styles.containerStyle}
          inputStyle={{ height: 40, paddingVertical: 0 }}
          returnKeyType="done"
          onSubmitEditing={() => {
            Keyboard.dismiss()
          }}
          focusedStyle={styles.selectedBorder}
          length={travellers?.length}
        />
      </View>
      {searchText.length > 2 && (
        <View>
          <UsersList travellers={travellers} onClick={onClickTraveller} searchedText={searchText} />
        </View>
      )}
    </View>
  )
}

export default PartnerComponent
