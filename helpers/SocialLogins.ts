import appleAuth from "@invertase/react-native-apple-authentication"
import auth from "@react-native-firebase/auth"
import { GoogleSignin, statusCodes } from "@react-native-google-signin/google-signin"
import {
  LoginManager,
  AccessToken,
  GraphRequest,
  GraphRequestManager,
} from "react-native-fbsdk-next"
import { runAdjustEvent } from "./UtilsHelper"

const getFacebookEmail = () =>
  new Promise((resolve) => {
    const infoRequest = new GraphRequest("/me?fields=email", null, (error, result) => {
      if (error) {
        console.log("Error fetching data: " + error.toString())
        resolve(null)
        return
      }

      resolve(result.email)
    })
    new GraphRequestManager().addRequest(infoRequest).start()
  })
export const googleSignIn = async () => {
  let userData = {}
  try {
    await GoogleSignin.hasPlayServices()
    await GoogleSignin.signIn()
    const { accessToken, idToken } = await GoogleSignin.getTokens()
    const credential = auth.GoogleAuthProvider.credential(idToken, accessToken)

    const {
      user: { uid },
      additionalUserInfo,
    } = await auth().signInWithCredential(credential)
    userData = { uid, ...additionalUserInfo }
    console.log({ uid, additionalUserInfo })
    return userData
  } catch (error) {
    switch (error.code) {
      case statusCodes.SIGN_IN_CANCELLED:
        runAdjustEvent("aajhe5")
        throw new Error("Google Sign In Cancelled")
      case statusCodes.IN_PROGRESS:
        throw new Error("Google Auth Already In Progress")
      case statusCodes.PLAY_SERVICES_NOT_AVAILABLE:
        throw new Error("Google Auth Requires Play Services")
      case "auth/account-exists-with-different-credential":
        throw new Error(
          "An account already exists with the same email address but different sign-in credentials. Try signing in with Facebook.",
        )
      default:
        throw new Error("Google Sign In Error", error.message)
    }
  }
}
export const facebookSignIn = async () => {
  try {
    const permissionResult = await LoginManager.logInWithPermissions(["public_profile", "email"])
    if (permissionResult.isCancelled) {
      throw "User cancelled the Facebook Sign process"
    }
    const data = await AccessToken.getCurrentAccessToken()
    if (!data) {
      runAdjustEvent("aajhe5")
      throw "User cancelled the Facebook Sign process"
    }
    const facebookCredential = auth.FacebookAuthProvider.credential(data.accessToken)
    const {
      user: { uid },
      additionalUserInfo,
    } = await auth().signInWithCredential(facebookCredential)
    const userData = { uid, ...additionalUserInfo }
    return userData
  } catch (error) {
    if (error?.code && error?.code === "auth/account-exists-with-different-credential") {
      const email = await getFacebookEmail()
      return { profile: { email: email } }
    } else {
      throw new Error("Facebook Sign In Error", error.message)
    }
  }
}

export const appleSignIn = async () => {
  // performs login request
  try {
    console.log("start")

    const appleAuthRequestResponse = await appleAuth.performRequest({
      requestedOperation: appleAuth.Operation.LOGIN,
      requestedScopes: [appleAuth.Scope.EMAIL, appleAuth.Scope.FULL_NAME],
    })

    if (appleAuthRequestResponse) {
      const { identityToken, nonce } = appleAuthRequestResponse
      const appleCredential = auth.AppleAuthProvider.credential(identityToken, nonce)
      const {
        user: { uid },
        additionalUserInfo,
      } = await auth().signInWithCredential(appleCredential)
      const userData = { uid, ...additionalUserInfo }
      return userData
    } else {
      runAdjustEvent("aajhe5")
      alert("something went wrong")
    }
  } catch (error) {
    console.log("apple sign in error ", error)
    alert(error)
  }
}
