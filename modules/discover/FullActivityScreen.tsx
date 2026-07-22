import React, { useEffect, useState } from "react"
import { View, Text, FlatList, BackHandler } from "react-native"
import FullActivityItem from "./components/FullActivityItem"
import FullActivityHeader from "./components/FullActivityHeader"
import { useDispatch, useSelector } from "react-redux"
import { AppLoader } from "@components/AppLoader"
import Theme from "@styles/Theme"
import { ContentStyles } from "@styles/Content"
import { getActivityContent } from "@redux/posts/PostActions"
import { postSelectors } from "@redux/posts/PostSelectors"
import { useLanguageHelper } from "@helpers/LanguageHelper"
import NavigationService from "@navigation/NavigationService"

interface IPropTypes {
  route?: any
}

const FullActivityScreen = (props: IPropTypes) => {
  const activityData = useSelector(postSelectors.activities)
  const loading = useSelector((state) => state?.post?.loading)
  const dispatch = useDispatch()
  const { translation } = useLanguageHelper()

  useEffect(() => {
    dispatch(getActivityContent(props?.route?.params?.place.place_id))
  }, [])

  useEffect(() => {
    const handler = BackHandler.addEventListener("hardwareBackPress", handleValidateClose)
    return () => handler.remove()
  }, [])
  const handleValidateClose = () => {
    NavigationService.goBack()
  }
  const renderItem = ({ item, index }) => {
    return <FullActivityItem data={item} />
  }

  return (
    <View style={{ flex: 1 }}>
      <FullActivityHeader name={translation("CIVITATIS.ACTIVITIES_TITLE")} />

      <FlatList data={activityData?.length == 0 ? [] : activityData} renderItem={renderItem} />
      {loading == true ? (
        <AppLoader
          size={"large"}
          color={Theme.ui.appSecondaryColor}
          style={ContentStyles.loaderOverlay}
        />
      ) : null}
    </View>
  )
}

export default FullActivityScreen
