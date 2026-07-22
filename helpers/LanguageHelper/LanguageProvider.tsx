import React, { Component } from "react"

import StorageHelper from "@helpers/StorageHelper"
import { LanguageContext } from "./LanguageContext"
import english from "./Languages/english"
import spanish from "./Languages/spanish"

interface Props {
  children?: any
  initialLocale: string
}

interface State {
  locale: string
  messages: any
}

class LanguageProvider extends Component<Props, State> {
  constructor(props: Props) {
    super(props)

    this.state = {
      locale: this.props.initialLocale,
      messages: english,
    }
  }

  public changeLocale = (locale) => {
    StorageHelper.saveItem(StorageHelper.StorageKeys.LOCALE, locale).then(() => {
      this.chooseLanguage(locale)
    })
  }

  public chooseLanguage = (locale) => {
    switch (locale) {
      case "en":
        this.setState({ messages: english })
        break
      case "es":
        this.setState({ messages: spanish })
        break
      default:
        break
    }
  }

  public componentDidMount() {
    StorageHelper.getItem(StorageHelper.StorageKeys.LOCALE).then((res) => {
      if (res) {
        this.chooseLanguage(res)
      } else {
        this.changeLocale(this.props.initialLocale)
      }
    })
  }

  public render() {
    const { children } = this.props
    return (
      <LanguageContext.Provider
        value={{
          locale: this.state.locale,
          changeLocale: this.changeLocale,
          translation: this.translation,
        }}
      >
        {children}
      </LanguageContext.Provider>
    )
  }

  public translation = (value: string, param?: string) => {
    return param ? this.state.messages[value].replace("%{}", param) : this.state.messages[value]
  }
}

export default LanguageProvider
