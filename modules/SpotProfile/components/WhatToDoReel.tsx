import React, { FC } from "react"
import { CountriesStyles as styles } from "@styles/CountriesStyles"
import { Label20Bold } from "@components/Text"
import { View, FlatList } from "react-native"
import { useSelector } from "react-redux"

import { TrendingItem } from "@components"
import { useLanguageHelper } from "@helpers/LanguageHelper"
interface WhatToDoProps {}

const WhatToDoReel: FC<WhatToDoProps> = () => {
  const { categories } = useSelector((state: any) => state)
  const { category = [] } = categories?.categoryState || {}
  const { translation } = useLanguageHelper()

  return (
    <View style={styles.reelContainer}>
      <Label20Bold style={styles.containerHeading}>
        {translation("SPOTPROFILE.WHATTODO")}
      </Label20Bold>
      <FlatList
        horizontal={true}
        showsHorizontalScrollIndicator={false}
        keyExtractor={(item, index) => `${index}`}
        data={category}
        contentContainerStyle={styles.flatListContainer}
        renderItem={TrendingItem}
      />
    </View>
  )
}

export default WhatToDoReel
