import { Label18Bold } from "@components/Text"
import { DiscoverTabStyles } from "@styles/DiscoverTabStyles"
import Theme from "@styles/Theme"
import React from "react"
import { View, ActivityIndicator } from "react-native"
import { useSelector } from "react-redux"
import { UserSelector } from "@redux/user/UserSelector"
import { List } from "@components/List"
import { TravellersListItem } from "./TravellersListItem"
import { useLanguageHelper } from "@helpers/LanguageHelper"

export const Destination = ({ resetFields }) => {
  const searchLoading = useSelector(UserSelector.searchLoading)
  const destinations = useSelector(UserSelector.searchedDestinations)
  const { translation } = useLanguageHelper()

  return (
    <View style={DiscoverTabStyles.travellerTabWraper}>
      {searchLoading ? (
        <ActivityIndicator color={Theme.custom.black} />
      ) : destinations?.length ? (
        <List
          data={destinations}
          keyExtractor={(item, index) => index?.toString()}
          style={DiscoverTabStyles.travellerList}
          KeyboardShouldPersistTaps={"always"}
          renderItem={({ item }) => (
            <TravellersListItem item={item} resetFields={resetFields} from={"destinations"} />
          )}
        />
      ) : (
        <Label18Bold>{translation("HOME.NORESULT")}</Label18Bold>
      )}
    </View>
  )
}
