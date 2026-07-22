import crashlytics from "@react-native-firebase/crashlytics"
import analytics from "@react-native-firebase/analytics"
export const setCrashlyticsCollectionEnabled = async (value) => {
  try {
    crashlytics().setCrashlyticsCollectionEnabled(value)
  } catch (error) {
    console.log(error.message)
  }
}
export const setAnalyticsCollectionEnabled = async (value) => {
  try {
    await analytics().setAnalyticsCollectionEnabled(value)
  } catch (error) {
    console.log(error.message)
  }
}
