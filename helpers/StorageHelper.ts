import AsyncStorage from "@react-native-async-storage/async-storage"

const StorageKeys = {
  // This is same with the response of login API->id, masterId,username, appLogo ,email, response
  UserInfo: "UserInfo",
  LOCALE: "locale",
  TOKEN: "access_token",
  PRINTER: "printer",
  FCM_TOKEN: "FCM_TOKEN",
  API_TOKEN: "api_token",
  CIVITATIS_TOKEN: " civitatis_token",
}

const saveItem = async (key, value) => {
  try {
    await AsyncStorage.setItem(key, value).then()
    return true
  } catch (error) {
    return false
  }
}

const removeItem = async (key) => {
  try {
    await AsyncStorage.removeItem(key)
    return true
  } catch (exception) {
    return false
  }
}

const getItem = async (key) => {
  try {
    const value = await AsyncStorage.getItem(key)
    if (value !== null) {
      return value
    } else {
      return false
    }
  } catch (error) {
    console.log(error)
    return false
  }
}

export default {
  removeItem,
  StorageKeys,
  getItem,
  saveItem,
}
