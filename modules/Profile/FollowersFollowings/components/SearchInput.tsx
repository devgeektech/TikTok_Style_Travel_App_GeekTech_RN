import React, { FC } from "react"
import { Input } from "@components"
import Theme from "@styles/Theme"
import { View } from "react-native"
import { FollowersFollowingsStyles as styles } from "@styles/FollowersFollowingsStyles"
import { useLanguageHelper } from "@helpers/LanguageHelper"
interface SearchInputProps {
  text: string
  onChangeText: (text: string) => void
  searchIconColor?: string
  onSubmitEditing?: (text: string) => void
  returnKeyType?: string
  showCloseIcon?: boolean
  onPressCloseIcon?: () => void
}

const SearchInput: FC<SearchInputProps> = ({
  text,
  onChangeText,
  searchIconColor = Theme.ui.inputBorderColor,
  onSubmitEditing,
  returnKeyType = "search",
  showCloseIcon = false,
  onPressCloseIcon,
}) => {
  const { translation } = useLanguageHelper()

  return (
    <View style={styles.searchContainer}>
      <Input
        iconColor={searchIconColor}
        iconName={"search"}
        containerStyle={styles.searchContainerStyle}
        inputStyle={styles.searchInputStyle}
        placeholder={translation("GENERAL.SEARCH")}
        onChangeText={onChangeText}
        value={text}
        onSubmitEditing={onSubmitEditing}
        returnKeyType={returnKeyType}
        placeholderTextColor={Theme.custom.customPlaceholder}
        showCloseIcon={showCloseIcon}
        onPressCloseIcon={onPressCloseIcon}
      />
    </View>
  )
}

export default SearchInput
