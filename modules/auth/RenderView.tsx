import React from "react"
import { ScrollView } from "react-native-gesture-handler"

interface IProps {
  socialAttempt: boolean
  children: any
}

export const RenderView = (props: IProps) => {
  const { socialAttempt = false } = props || {}
  return socialAttempt ? (
    <ScrollView style={{ flex: 1, paddingBottom: 30 }}>{props.children}</ScrollView>
  ) : (
    <>{props.children}</>
  )
}
