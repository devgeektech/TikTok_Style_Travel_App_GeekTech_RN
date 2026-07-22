import hoistNonReactStatics from "hoist-non-react-statics"
import React, { useContext } from "react"

import { LanguageContext } from "./LanguageContext"

export const translate = () => {
  return WrappedComponent => {
    const translate = props => {
      const { translation } = useContext(LanguageContext)
      return <WrappedComponent {...props} translation={translation} />
    }

    return hoistNonReactStatics(translate, WrappedComponent)
  }
}
