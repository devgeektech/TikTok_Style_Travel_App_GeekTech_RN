import React from "react"
import { DiscoverStyles as styles } from "@styles/DiscoverStyles"
import { Label20Bold } from "@components/Text"
import { View, FlatList } from "react-native"
import { useSelector, useDispatch } from "react-redux"
import { TrendingItem } from "@components"
import { categoriesSelectors } from "@redux/categories/CategorySelectors"
import { getGeneralCategory } from "@helpers/common"
import { getTrendingNowContent, setTrendingNowPage, setEndReached } from "@redux/posts/PostActions"
import { getSpotProfileCategoryReel } from "@redux/spotProfile/SpotProfileActions"
import SongItem from "@modules/AddContent/EditVideoScreen/Components/SongItem"
import { translateCategoryName } from "@helpers/UtilsHelper"
import { useAmplitude } from "@hooks/useAmplitude"
import { UserSelector } from "@redux/user/UserSelector"
interface Props {
  title: string
  from?: string
  country?: any
  region?: any
  province?: any
  city?: any
  showGeneralCategory?: boolean
}

const TrendingNow = ({
  title,
  from,
  country,
  region,
  province,
  city,
  showGeneralCategory = false,
}: Props) => {
  const categories = useSelector(categoriesSelectors.categoryList)
  const user = useSelector(UserSelector.currentUser)
  const dispatch = useDispatch()
  const [ampInstance] = useAmplitude()

  const onPressCategory = (item) => {
    if (from && from !== "") {
      dispatch(
        getSpotProfileCategoryReel({
          category_id: item.category_id,
          country_id: country?.country_id,
          region_id: region?.region_id,
          province_id: province?.province_id,
          city_id: city?.city_id,
        }),
      )
    } else {
      dispatch(setTrendingNowPage(1))
      dispatch(setEndReached(false))
      dispatch(getTrendingNowContent({ category_id: item.category_id, page: 1 }))
    }
    ampInstance.logEvent("TRENDING_NOW_WATCHED", {
      ...user,
      event_trigger_from: "Discover screen's Tranding Now reel",
    })
  }
  const getData = (categories) => {
    const categoriesTranslated = categories.map((item) => {
      return { ...item, category_name: translateCategoryName(item) }
    })
    if (showGeneralCategory == true) {
      return [getGeneralCategory(), ...categoriesTranslated]
    }
    return categoriesTranslated
  }

  return (
    <View style={styles.trendingNowReelContainer}>
      <Label20Bold style={styles.trendingTitle}>{title}</Label20Bold>
      <FlatList
        horizontal={true}
        showsHorizontalScrollIndicator={false}
        keyExtractor={(item, index) => `${index}`}
        data={getData(categories)}
        contentContainerStyle={styles.flatListContainer}
        renderItem={({ item }) => (
          <TrendingItem item={item} onPress={() => onPressCategory(item)} />
        )}
      />
    </View>
  )
}

export default TrendingNow
