import React, { useState } from "react"
import { FlatList, View, TouchableOpacity, ViewStyle } from "react-native"
import { WishListCategoriesStyles as styles } from "@styles/WishListCategoriesStyles"
import ContentItem from "../modules/WishListScreen/WishListCategories/components/ContentItem"
import CategoriesMap from "../modules/WishListScreen/WishListCategories/components/CategoriesMap"
import { CachedImage } from "@components"
import { formatDataForColumnList } from "@helpers/UtilsHelper"
import { useDispatch, useSelector } from "react-redux"
import { UserSelector } from "@redux/user/UserSelector"
import { useNavigation } from "@react-navigation/native"
import { setTrendingNowContent } from "@redux/posts/PostActions"
interface Props {
  mapDisplayed: boolean
  data: any
  selectedCategories: Array<string>
  spotProfile: any
  containerStyle?: ViewStyle
  isCity?: boolean
}

const ContentList = ({
  mapDisplayed,
  data,
  selectedCategories,
  spotProfile,
  containerStyle,
  isCity,
}: Props) => {
  const navigation = useNavigation()
  const currentUser = useSelector(UserSelector.currentUser)
  const dispatch = useDispatch()

  const onPress = (item, index) => {
    const posts = []
    data.forEach((item) => {
      if (item?.empty == true) {
      } else {
        posts.push(item?.post)
      }
    })

    dispatch(setTrendingNowContent(posts))
    navigation.navigate("ContentViewScreen", {
      fromTrending: true,
      selectedIndex: index,
      posts,
      spotData: item,
    })
  }

  return (
    <View style={[{ flex: 1 }, { ...containerStyle }]}>
      <FlatList
        numColumns={3}
        showsVerticalScrollIndicator={false}
        keyExtractor={(item, index) => `${index}`}
        data={formatDataForColumnList(data, 3)}
        contentContainerStyle={styles.contentContainerStyle}
        columnWrapperStyle={styles.columnWrapperStyle}
        nestedScrollEnabled={true}
        renderItem={({ item, index }) => (
          <ContentItem item={item} onPress={() => onPress(item, index)} />
        )}
      />

      {mapDisplayed && (
        <View
          style={{
            position: "absolute",
            zIndex: 3,
            left: 0,
            right: 0,
            bottom: 0,
            top: 0,
          }}
        >
          <CategoriesMap
            data={data}
            selectedCategories={selectedCategories}
            spotProfile={spotProfile}
            isCity={isCity}
            // mapStyle={mapStyle}
          />
        </View>
      )}
    </View>
  )
}

export default ContentList
