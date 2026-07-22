import React, { FC } from "react"
import { TouchableOpacity, StyleSheet } from "react-native"
import { Label12Light } from "@components/Text"
import { CachedImage } from "@components"
import { ContentStyles } from "@styles/Content"
import Theme from "@styles/Theme"
interface ReportButtonProps {
  onPress: () => void
  title: string
  noBorder?: boolean
}

const ReportButton: FC<ReportButtonProps> = ({ onPress, title, noBorder = false }) => {
  return (
    <TouchableOpacity
      activeOpacity={1}
      style={[styles.button, !noBorder && styles.buttonBorder]}
      onPress={onPress}
    >
      <Label12Light style={[ContentStyles.reportDescription, styles.titleText]}>
        {title}
      </Label12Light>
      <CachedImage source={require("@assets/images/next.png")} style={styles.rightImage} />
    </TouchableOpacity>
  )
}
const styles = StyleSheet.create({
  button: {
    width: "100%",
    height: 47,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  titleText: { marginTop: 0 },
  rightImage: { width: 7, height: 12, marginRight: 7, tintColor: Theme.custom.black },
  buttonBorder: { borderBottomColor: Theme.custom.buttonBorderColor, borderBottomWidth: 1 },
})
export default ReportButton
