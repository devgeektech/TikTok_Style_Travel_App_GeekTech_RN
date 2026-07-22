import React, { useState } from "react"
import { Keyboard } from "react-native"
import { Input } from "@components"
import Theme from "@styles/Theme"
import { AddContentStyle } from "@styles/AddContentStyle"
import { IPostData } from "@redux/posts/IPostTypes"
import { useLanguageHelper } from "@helpers/LanguageHelper"

interface Props {
  post: any
}

const DescriptionInput = ({ post }: Props) => {
  const [desc, setDescription] = useState(post?.description)

  const onTextChange = (text) => {
    let _desc = desc
    _desc = text

    setDescription(text)
    post.description = _desc
  }
  const { translation } = useLanguageHelper()

  return (
    <Input
      value={post?.description}
      placeholder={translation("EDITCONTENT.WRITE_COMMENTS")}
      containerStyle={AddContentStyle.descriptionInputContainer}
      inputStyle={AddContentStyle.descriptionInput}
      placeholderTextColor={Theme.ui.grey6}
      onChangeText={(text) => {
        onTextChange(text)
      }}
      multiline={true}
      editable={true}
      underlineColorAndroid="transparent"
      returnKeyType="done"
      onSubmitEditing={() => {
        Keyboard.dismiss()
      }}
      blurOnSubmit={true}
      onFucus={() => props.focusableInput(true)}
      onBlur={() => {
        props.focusableInput(false)
      }}
    />
  )
}

export default DescriptionInput
