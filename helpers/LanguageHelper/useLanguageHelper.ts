import React, { useContext } from "react"
import { LanguageContext } from "./LanguageContext"

export const useLanguageHelper = () => {
  const { changeLocale, translation } = useContext(LanguageContext)

  const changeLanguage = (locale) => changeLocale(locale)

  return {
    translation,
    changeLanguage,
  }
}
