import { CommonActions, createNavigationContainerRef, StackActions } from "@react-navigation/native"
import * as React from "react"

let _navigator
export const navigationRef = React.createRef()
function setTopLevelNavigator(navigatorRef) {
  _navigator = navigatorRef
}

function navigate(routeName: any, params): void {
  // if (navigationRef.isReady()) {
  navigationRef?.current.navigate(routeName, params)
  // }
}
function push(routeName: never, params) {
  navigationRef?.current?.dispatch(StackActions.push(routeName, params))
}

function goBack() {
  navigationRef?.current.dispatch(CommonActions.goBack())
}

function navigateAndReset(routeName, index = 0) {
  navigationRef?.current.dispatch(
    CommonActions.reset({
      index: index,
      routes: [{ name: routeName }],
    }),
  )

  // CommonActions.reset({
  //   index: index,
  //   actions: [
  //     CommonActions.navigate({
  //       routeName,
  //     }),
  //   ],
  // })
}

function navigateAndResetWithParams(routeName, params) {
  // _navigator.dispatch(
  //   CommonActions.reset({
  //     index: 0,
  //     actions: [
  //       CommonActions.navigate({
  //         routeName,
  //         params,
  //       }),
  //     ],
  //   }),
  // )

  navigationRef?.current.dispatch(
    CommonActions.reset({
      index: 0,
      routes: [{ name: routeName, params: { ...params } }],
    }),
  )
}

export default {
  navigate,
  navigateAndReset,
  navigateAndResetWithParams,
  setTopLevelNavigator,
  goBack,
  push,
}
