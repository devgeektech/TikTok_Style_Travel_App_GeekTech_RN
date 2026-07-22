import Theme from "@styles/Theme"
import React, { useCallback, useEffect, useRef, useState } from "react"
import {
  Dimensions,
  StyleSheet,
  Text,
  View,
  FlatList,
  StatusBar,
  TouchableOpacity,
} from "react-native"
import { useDispatch, useSelector } from "react-redux"
import { isIos } from "@helpers/UtilsHelper"
import { SafeAreaa } from "@components/SafeArea"
import { FinderStyles as styles } from "@styles/FinderStyles"
import { Label15Bold, Label10Light } from "@components"

import { AppIcon, AppImage, CachedImage } from "@components"
import { Label12 } from "@components/Text"
import { albumSelectors } from "@redux/albums/AlbumsSelectors"
import { getSize } from "@styles/responsive"

const spImage = require("@assets/images/sp.png")
interface Props {
  item?: any
  onPress: (id: number) => void
  selected: boolean
  sp?: boolean
  title?: string
}

const AirportItem = ({ item, onPress, selected, sp = false, title = "" }: Props) => {
  return (
    <TouchableOpacity style={styles.categoryBtn} onPress={() => onPress(sp ? {} : item)}>
      {selected && (
        <View
          style={[
            styles.selectedCategoryAirport,
            sp == false ? { ...styles.borderAirport } : { ...styles.fkOverlay },
          ]}
        >
          <CachedImage
            source={require("@assets/images/yellowTick.png")}
            style={{ zIndex: 1, width: 29, height: 21 }}
          />
        </View>
      )}
      <AppImage
        source={sp == true ? spImage : { uri: item?.image }}
        style={[styles.categoryImg, sp == false && styles.border]}
      />
      <Label12 style={[styles.categoryBtnText]}>{sp == true ? title : item?.name}</Label12>
    </TouchableOpacity>
  )
}

export default AirportItem
