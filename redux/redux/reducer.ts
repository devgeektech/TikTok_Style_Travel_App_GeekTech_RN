import StorageHelper from "@helpers/StorageHelper"
import { AlbumsReducer } from "@redux/albums/AlbumsReducer"
import { AuthActionTypes } from "@redux/auth/AuthActionTypes"
import { AuthReducer } from "@redux/auth/AuthReducer"
import { CategoryReducer } from "@redux/categories/CategoryReducer"
import { PostReducer } from "@redux/posts/PostReducer"
import { RouteReducer } from "@redux/route/RouteReducer"
import { UserReducer } from "@redux/user/UserReducer"
import { CommunityReducer } from "@redux/community/CommunityReducer"
import { ComplaintReducer } from "@redux/complaints/ComplaintReducer"
import { combineReducers } from "redux"
import { NotificationReducer } from "@redux/notifications/NotificationReducer"
import { SpotProfileReducer } from "@redux/spotProfile/SpotProfileReducer"
import { WishlistReducer } from "@redux/wishlist/WishlistReducer"
import { PassportReducer } from "@redux/passport/PassportReducer"
import { TripsReducer } from "@redux/trips/TripsReducer"
import { AirportReducer } from "@redux/airports/AirportReducer"
import { VersionReducer } from "@redux/version/VersionReducer"

const appReducer = combineReducers({
  auth: AuthReducer,
  user: UserReducer,
  categories: CategoryReducer,
  post: PostReducer,
  albums: AlbumsReducer,
  bottomRoute: RouteReducer,
  notifications: NotificationReducer,
  communities: CommunityReducer,
  complaints: ComplaintReducer,
  spotProfile: SpotProfileReducer,
  wishlist: WishlistReducer,
  passport: PassportReducer,
  trips: TripsReducer,
  airports: AirportReducer,
  version: VersionReducer,
})

const rootReducer = (state, actions) => {
  if (actions.type === AuthActionTypes.LOGOUT_USER_START) {
    StorageHelper.removeItem(StorageHelper.StorageKeys.UserInfo)
      .then(() => null)
      .catch(() => null)
    StorageHelper.removeItem(StorageHelper.StorageKeys.TOKEN)
      .then(() => null)
      .catch(() => null)
    return appReducer(undefined, actions) //reset global state
  }

  return appReducer(state, actions)
}

export default rootReducer
