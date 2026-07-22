import "react-native-gesture-handler"

import useSagas from "@helpers/useSagas"
import { RootNavigation } from "@navigation/RootNavigation"
import codePush from "react-native-code-push"
import React, { useEffect } from "react"
import { Provider } from "react-redux"
import { setCrashlyticsCollectionEnabled, setAnalyticsCollectionEnabled } from "@helpers/Analytics"
import { LanguageProvider, useLanguageHelper } from "@helpers/LanguageHelper/index"
import messaging from "@react-native-firebase/messaging"
import { initPushNotifications } from "@helpers/PushHelpers"
import { applyMiddleware, compose, createStore } from "redux"
import createSagaMiddleware from "redux-saga"
import reducers from "@redux/redux/reducer"
import reactotronConfig from "../reactotron"
import SplashScreen from "react-native-splash-screen"
import { RootSiblingParent } from "react-native-root-siblings"
import { Settings } from "react-native-fbsdk-next"
import { useAmplitude } from "@hooks/useAmplitude"
import { AdjustInit, unmountAdjustConfig } from "./initAdjust"
import { enviornment } from "@helpers/config"

let codePushOptions = {
  checkFrequency: codePush.CheckFrequency.ON_APP_RESUME,
  installMode: codePush.InstallMode.IMMEDIATE,
}

let App = () => {
  const [runSagas] = useSagas()
  const [ampInstance] = useAmplitude()

  const sagaMiddleware = createSagaMiddleware()

  const composeEnhancers = window.__REDUX_DEVTOOLS_EXTENSION_COMPOSE__ || compose

  const store = createStore(
    reducers,
    composeEnhancers(applyMiddleware(sagaMiddleware), reactotronConfig.createEnhancer()),
  )

  runSagas(sagaMiddleware)

  useEffect(() => {
    SplashScreen.hide()
    initPushNotifications()
    setCrashlyticsCollectionEnabled(true)
    setAnalyticsCollectionEnabled(true)

    //FB SDK
    Settings.setAppID(`${enviornment.FB_APP_ID}`) //to use multiple apps
    Settings.initializeSDK() //fb sdk initialization
    AdjustInit()

    messaging().onNotificationOpenedApp((remoteMessage) => {
      //move to specific screen
    })

    // Check whether an initial notification is available
    messaging()
      .getInitialNotification()
      .then((remoteMessage) => {
        if (remoteMessage) {
          //here set initial route
        }
      })

    return function unmount() {
      unmountAdjustConfig()
    }
  }, [])

  useEffect(() => {
    //Amplitude
    ampInstance
      .init(`${enviornment.AMPLITUDE_API}`)
      .then(() => {
        console.info(`   ------------------------------------------
          >>>> Amplitude has been initialized! <<<<
          ------------------------------------------
        `)
      })
      .catch((err) => {
        console.error("ERROR: ", err)
      })
  }, [ampInstance])

  return (
    <RootSiblingParent>
      <Provider store={store}>
        <LanguageProvider initialLocale={"en"}>
          <RootNavigation />
        </LanguageProvider>
      </Provider>
    </RootSiblingParent>
  )
}

App = codePush(codePushOptions)(App)
export default App
