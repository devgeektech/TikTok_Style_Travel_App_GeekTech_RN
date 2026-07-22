import React, { forwardRef } from "react"

import { FlatList } from "react-native"

export const List = forwardRef((props, ref) => {
  return <FlatList data={props?.data} ref={ref} {...props} keyboardShouldPersistTaps={"always"} />
})
