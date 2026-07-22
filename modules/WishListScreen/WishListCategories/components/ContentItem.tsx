import React from "react"
import { WishListCategoriesStyles as styles } from "@styles/WishListCategoriesStyles"
import Theme from "@styles/Theme"
import { AppIcon, CachedBackgroundImage } from "@components"
import { View, TouchableOpacity } from "react-native"

let DEFAULT_URL = "https://cdn.britannica.com/98/175498-050-97BD7DE6/Alhambra-Granada-Spain.jpg"
interface Props {
  item: any
  onPress: (item: any) => void
}

const ContentItem = ({ item, onPress }: Props) => {
  const { post } = item

  if (item.empty === true) {
    return <View style={[styles.contentItem, styles.itemInvisible]} />
  }

  return (
    <TouchableOpacity onPress={onPress}>
      <CachedBackgroundImage
        source={{ uri: post?.thumbnail_url || DEFAULT_URL }}
        style={styles.contentItem}
      >
        <AppIcon
          icon={{
            name: "fa/play",
            color: Theme.custom.white,
            size: 17,
            style: styles.playIcon,
          }}
        />
      </CachedBackgroundImage>
    </TouchableOpacity>
  )
}

export default ContentItem
