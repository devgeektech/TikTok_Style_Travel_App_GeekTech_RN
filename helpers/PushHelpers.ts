import messaging from "@react-native-firebase/messaging"
import StorageHelper from "@helpers/StorageHelper"
export const initPushNotifications = () => {
  messaging()
    .hasPermission()
    .then(async (enabled) => {
      const authorizationStatus = await messaging().requestPermission()

      if (authorizationStatus) {
        console.log("Permission status:", authorizationStatus)
      }

      if (enabled) {
        getToken()
      } else {
        messaging()
          .requestPermission()
          .then(() => {
            getToken()
          })
          .catch((error) => {
            console.log("User has rejected fcm permissions, error = ", error)
          })
      }
    })
    .catch((error) => {
      console.log("An error has ocurred, error = ", error)
    })
}

export const getToken = async () => {
  let token = await messaging().getToken()
  if (token) {
    StorageHelper.saveItem(StorageHelper.StorageKeys.FCM_TOKEN, token)
  }
}
