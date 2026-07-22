import React from "react"
import { CachedImage } from "@components"

export const AppImage = React.memo(({ ...rest }) => {
  return <CachedImage resizeMode={"cover"} {...rest} />
})
