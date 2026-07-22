import React, { useState, useEffect } from "react"
import { View, TouchableOpacity } from "react-native"
import { WishListStyles as styles } from "@styles/WishListStyles"
import { CachedBackgroundImage,AppIcon } from "@components"
import { Label16Bold } from "@components/Text"
import { getSpotImage, getDiscoverImage } from "@helpers/UtilsHelper"
import Theme from "@styles/Theme";

interface Props {
  onPress: () => void
  item: any,
  isEditing:boolean,
  onPressDelete:(item:any)=>void
}

const TripItem = ({ onPress, item, isEditing, onPressDelete }: Props) => {
  const deleteIcon = {
    name: "fo/trash",
    color: Theme.ui.trashIcon,
    size: 25,
  }
  const [image, setImage] = useState("")

  useEffect(() => {
    getImage()
  }, [item])

  const getImage = () => {
    if (item?.trip_destinations[0]?.place) {
      let place = item?.trip_destinations[0]?.place
      setImage(getDiscoverImage(place))

      // let img = place?.spot_image
      // if (img !== null && img !== undefined && img !== "") {
      //   setImage(img)
      // } else {
      //   if (place?.is_country == true) {
      //     setImage(getSpotImage(place?.country))
      //   } else if (place?.is_region == true) {
      //     setImage(getSpotImage(place?.region))
      //   } else if (place?.is_province == true) {
      //     setImage(getSpotImage(place?.province))
      //   } else if (place?.is_city == true) {
      //     setImage(getSpotImage(place?.city))
      //   }
      // }
    }
  }
  return (
    <TouchableOpacity onPress={onPress} activeOpacity={0.5}>
      <CachedBackgroundImage
        source={{
          uri: image,
        }}
        imageStyle={styles.imageBorder}
        style={styles.tripImage}
      >
        <View style={styles.tripTitleContainer}>
          <Label16Bold style={styles.tripTitle} numberOfLines={2}>
            {item.name}
          </Label16Bold>
        </View>
        {
          isEditing&&(
                <TouchableOpacity
                    activeOpacity={0.6}
                    onPress={onPressDelete}
                    style={styles.deleteButton}
                >
                  <AppIcon icon={deleteIcon} />
                </TouchableOpacity>
            )
            ||null
        }

      </CachedBackgroundImage>
    </TouchableOpacity>
  )
}

export default TripItem
