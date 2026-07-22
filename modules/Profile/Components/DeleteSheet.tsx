import React, { FC, forwardRef } from "react"
import RBSheet from "react-native-raw-bottom-sheet"
import { Label18Bold, Label16 } from "@components/Text"
import { View, TouchableOpacity } from "react-native"
import Theme from "@styles/Theme"
import { ContentStyles } from "@styles/Content"
import { AppIcon } from "@components"
interface DeleteSheetProps {
  onDeletePress: () => void
}

const DeleteSheet: FC<DeleteSheetProps> = forwardRef(({ onDeletePress }, ref) => {
  return (
    <RBSheet
      ref={ref}
      closeOnDragDown={true}
      closeOnPressMask={true}
      height={210}
      customStyles={{
        wrapper: ContentStyles.wrapper,
        draggableIcon: ContentStyles.draggableIcon,
        container: ContentStyles.reportSheet,
      }}
    >
      <View style={ContentStyles.navBar}>
        <View style={ContentStyles.leftContainer} />
        <View style={ContentStyles.centerContainer}>
          <Label18Bold style={ContentStyles.sheetTitle}>Content Options</Label18Bold>
        </View>
        <View style={ContentStyles.rightContainer}>
          <AppIcon
            onPress={() => ref?.current.close()}
            icon={{
              name: "ii/close",
              color: "black",
              size: 35,
            }}
          />
        </View>
      </View>
      <TouchableOpacity style={ContentStyles.deleteButton} onPress={onDeletePress}>
        <AppIcon
          icon={{
            name: "mc/delete",
            color: Theme.custom.delete,
            size: 30,
          }}
        />
        <Label16 style={ContentStyles.deleteVideoText}>Delete video</Label16>
      </TouchableOpacity>
    </RBSheet>
  )
})

export default DeleteSheet
