import React from "react"
import { List } from "@components/List"
import { TravellersListItem } from "./TravellersListItem"
import { View, ActivityIndicator } from "react-native"
import { DiscoverTabStyles } from "@styles/DiscoverTabStyles"
import { useSelector } from "react-redux"
import { UserSelector } from "@redux/user/UserSelector"
import { Label18Bold } from "@components/Text"
import { getHeight } from "@styles/responsive"
import Theme from "@styles/Theme"
import { useLanguageHelper } from "@helpers/LanguageHelper"

export const Travellers = ({ resetFields }) => {
  const searchLoading = useSelector(UserSelector.searchLoading)
  const travellers = useSelector(UserSelector.searchedTravellers)
  const { translation } = useLanguageHelper()
  return (
    <View style={DiscoverTabStyles.travellerTabWraper}>
      {searchLoading ? (
        <ActivityIndicator color={Theme.custom.black} />
      ) : travellers?.length ? (
        <List
          data={travellers}
          keyExtractor={(item, index) => index?.toString()}
          style={DiscoverTabStyles.travellerList}
          KeyboardShouldPersistTaps={"always"}
          renderItem={({ item }) => <TravellersListItem {...item} resetFields={resetFields} />}
        />
      ) : (
        <Label18Bold>{translation("HOME.NORESULT")}</Label18Bold>
      )}
    </View>
  )
}
