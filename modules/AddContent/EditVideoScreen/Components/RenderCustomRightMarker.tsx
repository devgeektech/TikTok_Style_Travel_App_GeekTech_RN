import { AppIcon } from "@components"
import { AddContentStyle } from "@styles/AddContentStyle"
import Theme from "@styles/Theme"
import React from "react"
import { View } from "react-native"

const RenderCustomRightMarker = (isTrimbarSelected) => (
  <View
    style={[
      AddContentStyle.trimmerButton,
      AddContentStyle.trimBtnRightRadius,
      isTrimbarSelected ? AddContentStyle.trimbarBtnSelected : AddContentStyle.trimbarBtnUnSelected,
    ]}
  >
    <AppIcon
      icon={{
        name: "fa/angle-right",
        color: Theme.ui.backgroundWhite,
        size: 25,
      }}
    />
  </View>
)

export default React.memo(RenderCustomRightMarker)
