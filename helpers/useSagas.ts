import { AlbumsSaga } from "@redux/albums/AlbumsSaga"
import { AuthSaga } from "@redux/auth/AuthSaga"
import { CategorySaga } from "@redux/categories/CategorySaga"
import { NotificationSaga } from "@redux/notifications/NotificationSaga"
import { PostSaga } from "@redux/posts/PostSaga"
import { UserSaga } from "@redux/user/UserSaga"
import { CommunitySaga } from "@redux/community/CommunitySaga"
import { ComplaintSaga } from "@redux/complaints/ComplaintSaga"
import { SpotProfileSaga } from "@redux/spotProfile/SpotProfileSaga"
import { WishlistSaga } from "@redux/wishlist/WishlistSaga"
import { PassportSaga } from "@redux/passport/PassportSaga"
import { TripsSaga } from "@redux/trips/TripsSaga"
import { AirportSaga } from "@redux/airports/AirportSaga"
import { VersionSaga } from "@redux/version/VersionSaga"

const useSagas = () => {
  const runSagas = (sagaMiddleware) => {
    sagaMiddleware.run(AuthSaga)
    sagaMiddleware.run(UserSaga)
    sagaMiddleware.run(CategorySaga)
    sagaMiddleware.run(PostSaga)
    sagaMiddleware.run(AlbumsSaga)
    sagaMiddleware.run(NotificationSaga)
    sagaMiddleware.run(CommunitySaga)
    sagaMiddleware.run(ComplaintSaga)
    sagaMiddleware.run(SpotProfileSaga)
    sagaMiddleware.run(WishlistSaga)
    sagaMiddleware.run(PassportSaga)
    sagaMiddleware.run(TripsSaga)
    sagaMiddleware.run(AirportSaga)
    sagaMiddleware.run(VersionSaga)
  }

  return [runSagas]
}

export default useSagas
