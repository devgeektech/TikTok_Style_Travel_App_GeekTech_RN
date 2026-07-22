import React, { memo, useState } from "react"
import { AppIcon, Loader } from "@components"
import { VisitedCountriesStyles as styles } from "@styles/VisitedCountriesStyles"
import { View, Text, TouchableOpacity, FlatList } from "react-native"
import { deletingPassportCountyAction } from "@redux/passport/PassportAction"
import { useLanguageHelper } from "@helpers/LanguageHelper"

function VisitedCountries({ data, setEditable, editable, deleteCountryLoader, dispatch }) {
  const [selectedItem, setSelectedItem] = useState<any>([])

  const _selectUnselect = (passportCountry_id) => {
    let temp = [...selectedItem]
    let isItemselected = temp.some((item) => item === passportCountry_id)
    if (isItemselected) {
      const index = temp.findIndex((obj) => obj === passportCountry_id)
      temp.splice(index, 1)
    } else {
      temp.push(passportCountry_id)
    }
    setSelectedItem(temp)
  }

  const renderListItem = ({ item }) => {
    return (
      <View
        style={{
          height: 50,
          flexDirection: "row",
          justifyContent: "space-between",
          opacity: selectedItem?.some((value) => value === item.passportCountry_id) ? 0.5 : 1,
        }}
      >
        <Text style={{ color: "#000", fontSize: 18 }}>
          {item?.destination.charAt(0).toUpperCase() + item?.destination.slice(1).toLowerCase()}
        </Text>
        {editable && (
          <TouchableOpacity
            style={{ marginRight: 20 }}
            onPress={() => {
              _selectUnselect(item.passportCountry_id)
            }}
          >
            <AppIcon
              icon={{
                name: "fa/trash",
                color: "red",
                size: 25,
              }}
            />
          </TouchableOpacity>
        )}
      </View>
    )
  }

  const ListEmptyComponent = () => {
    const { translation } = useLanguageHelper()

    return (
      <View>
        <Text>{translation("GENERAL.NODATA")}</Text>
      </View>
    )
  }

  const saveChanges = () => {
    if (selectedItem.length > 0) {
      dispatch(deletingPassportCountyAction(selectedItem))
    }
    setEditable(!editable)
  }
  const { translation } = useLanguageHelper()

  return (
    <View style={styles.listContainer}>
      <View style={styles.visitedTitleContainer}>
        <Text style={styles.visitedTitle}> {translation("PASSPORT.DESTINATIONS_VISITED")}</Text>
        {editable ? (
          <TouchableOpacity
            activeOpacity={0.5}
            onPress={saveChanges}
            style={editable ? styles.savebutton : styles.editButton}
          >
            <Text style={{ fontWeight: "bold", color: "#ffffff" }}>
              {translation("GENERAL.SAVE")}
            </Text>
          </TouchableOpacity>
        ) : (
          <TouchableOpacity
            activeOpacity={0.5}
            onPress={() => setEditable(!editable)}
            style={editable ? styles.savebutton : styles.editButton}
          >
            <Text style={{ fontWeight: "bold", color: "#000000" }}>
              {translation("GENERAL.EDIT")}
            </Text>
          </TouchableOpacity>
        )}
      </View>
      {/* {deleteCountryLoader && (
        <Loader style={{ height: 70, flex: 0.5, zIndex: 111 }} color="green" />
      )} */}
      <View style={styles.greenHorizentalLine} />
      <FlatList
        keyExtractor={(item) => item.passportCountry_id.toString() + "ab"}
        data={data}
        renderItem={renderListItem}
        ListEmptyComponent={ListEmptyComponent}
        extraData={selectedItem}
      />
    </View>
  )
}

export default VisitedCountries
// export default memo(VisitedCountries)
