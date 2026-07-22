import React, { createContext } from "react"

export const LanguageContext = createContext({
  locale: "en",
  changeLocale: (locale: string) => {},
  translation: (value: string, valueString?: string) => value,
})
