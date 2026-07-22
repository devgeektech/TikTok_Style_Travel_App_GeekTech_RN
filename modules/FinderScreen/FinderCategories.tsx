import Theme from "@styles/Theme"
import React, { useEffect, useState } from "react"
import { View, ScrollView } from "react-native"
import { useDispatch, useSelector } from "react-redux"
import { SafeAreaa } from "@components/SafeArea"
import Header from "./components/Header"
import { FinderStyles as styles } from "@styles/FinderStyles"
import Headline from "./components/Headline"
import { categoryProgress } from "@redux/categories/CategoryActions"
import { categoriesSelectors } from "@redux/categories/CategorySelectors"
import CategoryItem from "./components/CategoryItem"
import { AppStatuBar } from "@components/AppStatusBar"
import Button from "@modules/FinderScreen/components/Button"
import Dots from "./components/Dots"
import NavigationService from "@navigation/NavigationService"
import OverlaySpinner from "react-native-loading-spinner-overlay"

const FinderCategories = () => {
  const categoryList = useSelector(categoriesSelectors.categoryList)
  const categoryLoading = useSelector(categoriesSelectors.categoryLoading)
  const [selectedCategories, setSelectedCategories] = useState([])
  const [fkSelected, setFkSelected] = useState(false)
  const dispatch = useDispatch()
  useEffect(() => {
    dispatch(categoryProgress())
  }, [])
  return (
    <SafeAreaa
      style={{ backgroundColor: Theme.custom.white, flex: 1 }}
      edges={["right", "top", "left"]}
    >
      <AppStatuBar />
      <Header title={"READY TO INSPIRE YOU"} noBackButton={true} />
      <ScrollView style={styles.scrollContainer}>
        <Headline text1={"What are you looking for?"} text2={"(multi-choice)"} />
        {categoryList.length > 0 && (
          <View style={styles.categories}>
            {fkSelected && <View style={styles.disabledView} />}
            {categoryList?.map((cat, key) => {
              return (
                <CategoryItem
                  item={cat}
                  onPress={(item) => {
                    if (selectedCategories.includes(item?.category_id)) {
                      console.log("clicked item ", item)
                      let filteredCategories = selectedCategories.filter(
                        (cId) => cId !== item?.category_id,
                      )
                      setSelectedCategories([...filteredCategories])
                    } else {
                      setSelectedCategories([...selectedCategories, item?.category_id])
                    }
                  }}
                  key={cat?.category_id}
                  selected={selectedCategories.includes(cat?.category_id)}
                />
              )
            })}
          </View>
        )}
        {categoryList.length > 0 && (
          <View style={styles.fkContainer}>
            <CategoryItem
              fk={true}
              title={`I don’t give a f*ck`}
              onPress={() => {
                if (fkSelected) {
                  setFkSelected(false)
                } else {
                  setSelectedCategories([])
                  setFkSelected(true)
                }
              }}
              selected={fkSelected}
            />
          </View>
        )}
        {categoryList.length > 0 && (
          <Button
            selected={fkSelected || selectedCategories.length > 0}
            onPress={() => {
              NavigationService.navigate("FinderAirportsScreen")
            }}
            disabled={fkSelected == false && selectedCategories.length == 0}
            text={"NEXT"}
          />
        )}
      </ScrollView>
      <View>{categoryList.length > 0 && <Dots activeIndex={0} />}</View>
      <OverlaySpinner color={Theme.ui.appSecondaryColor} visible={categoryLoading} />
    </SafeAreaa>
  )
}

export default FinderCategories
