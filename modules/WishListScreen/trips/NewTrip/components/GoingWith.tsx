import React from "react"
import { View, TouchableOpacity } from "react-native"
import { TripsStyles as styles } from "@styles/TripsStyles"
import { Label13Bold, CachedImage } from "@components"
import Headline from "./Headline"
import { useLanguageHelper } from "@helpers/LanguageHelper"

interface Props {
  selected: number
  setSelected: (id: number) => void
}

const GoingWith = ({ selected, setSelected }: Props) => {
  const { translation } = useLanguageHelper()

  const GOING_WITH = [
    { id: 0, title: "Solo", image: require("@assets/images/goingWith/solo.png") },
    {
      id: 1,
      title: translation("NEWTRIP.FRIENDS"),
      image: require("@assets/images/goingWith/friends.png"),
    },
    {
      id: 2,
      title: translation("NEWTRIP.FAMILY"),
      image: require("@assets/images/goingWith/family.png"),
    },
    {
      id: 3,
      title: translation("NEWTRIP.COUPLE"),
      image: require("@assets/images/goingWith/couple.png"),
    },
  ]

  const GoingWithItem = ({ item }) => {
    return (
      <TouchableOpacity
        style={styles.goingWithItemButton}
        activeOpacity={0.6}
        onPress={() => setSelected(item.id)}
      >
        <View style={styles.goingWithItemImage}>
          {selected == item.id && (
            <View style={styles.goingWithItemSelectedContainer}>
              <CachedImage
                source={require("@assets/images/goingWith/yellow_check.png")}
                style={{ zIndex: 7, width: 29, height: 21 }}
              />
            </View>
          )}
          <CachedImage source={item.image} style={styles.goingWithItemImage} />
        </View>
        <Label13Bold style={styles.goingWithTitle}>{item.title}</Label13Bold>
      </TouchableOpacity>
    )
  }
  return (
    <View style={styles.goingWithContainer}>
      <Headline text1={translation("NEWTRIP.WHO_ARE_YOU_GOING_WITH")} style={{ marginTop: 16 }} />
      <View style={styles.goingWithItemsContainer}>
        {GOING_WITH.map((item) => (
          <GoingWithItem item={item} key={item.id} />
        ))}
      </View>
    </View>
  )
}

export default GoingWith
