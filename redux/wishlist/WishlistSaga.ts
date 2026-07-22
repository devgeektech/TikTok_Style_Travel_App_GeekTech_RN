import { WishlistTypes } from "./WishlistActionsTypes"
import {
  wishlistSuccess,
  wishlistFailed,
  setWishlistLoading,
  setMyWishlist,
  setWishlist,
  setWishlistAlbums,
  deleteWishlistFromStore,
  getWishlist,
  getWishlistAlbums,
  getWishlistsData,
  setMapDetail,
} from "./WishlistActions"

import { WISHLIST } from "@api/Endpoint"
import { axiosInstance } from "@api/axios"

import { call, put, takeLatest } from "redux-saga/effects"

function* addRemoveWishlist(action) {
  try {
    const { post_id } = action.payload
    const request = { post_id }
    const res = yield call(axiosInstance.post, WISHLIST.ADD_REMOVE_WISHLIST, request)
    if (res?.data) {
      yield put(wishlistSuccess(res.data.data))
    } else {
      alert("Unable to process your request!")
      yield put(wishlistFailed())
    }
  } catch (err) {
    yield put(wishlistFailed())
  }
}
function* getMyWishlists(action) {
  try {
    const res = yield call(axiosInstance.get, WISHLIST.GET_MY_WISHLIST)
    if (res?.data) {
      yield put(setMyWishlist(res.data))
    } else {
      yield put(setWishlistLoading(false))
    }
  } catch (err) {
    yield put(setWishlistLoading(false))
  }
}
function* getMyWishlist(action) {
  try {
    const res = yield call(axiosInstance.get, WISHLIST.GET_WISHLIST)
    if (res?.data) {
      yield put(setWishlist(res.data))
    } else {
      yield put(setWishlistLoading(false))
    }
  } catch (err) {
    yield put(setWishlistLoading(false))
  }
}
function* getMyWishlistAlbums(action) {
  try {
    let wishlistAlbum = action?.payload
    const res = yield call(axiosInstance.get, WISHLIST.GET_WISHLIST_ALBUMS, {
      params: { ...wishlistAlbum },
    })
    if (res?.data) {
      yield put(setWishlistAlbums(res.data))
    } else {
      yield put(setWishlistLoading(false))
    }
  } catch (err) {
    yield put(setWishlistLoading(false))
  }
}
function* deleteWishlist(actions: any) {
  try {
    yield put(setWishlistLoading(true))
    const request: any = actions.payload || {}
    const res = yield call(axiosInstance.delete, WISHLIST.DELETE_WISHLIST, { data: request })
    if (res.data) {
      yield put(deleteWishlistFromStore(request))
      yield put(getWishlist())
      yield put(getWishlistsData())
      yield put(setWishlistLoading(false))
    } else {
      yield put(setWishlistLoading(false))

      alert("Unable to process your request!")
    }
  } catch (err) {
    yield put(setWishlistLoading(false))
    alert("Unable to process your request!")
  }
}

function* getMapDetail(action: any) {
  try {
    const request = action.payload
    const res = yield call(axiosInstance.post, WISHLIST.GET_ZOOM_LEVEL, request)
    if (res?.data) {
      yield put(setMapDetail(res?.data))
    } else {
      console.log("unable to fetch map detail")
    }
  } catch (err) {
    console.log("fetching map detail error => ", err)
  }
}

export function* WishlistSaga() {
  yield takeLatest(WishlistTypes.ADD_TO_WISHLIST, addRemoveWishlist)
  yield takeLatest(WishlistTypes.GET_MY_WISHLIST, getMyWishlists)
  yield takeLatest(WishlistTypes.GET_WISHLIST, getMyWishlist)
  yield takeLatest(WishlistTypes.GET_WISHLIST_ALBUMS, getMyWishlistAlbums)
  yield takeLatest(WishlistTypes.DELETE_WISHLIST, deleteWishlist)
  yield takeLatest(WishlistTypes.GET_MAP_DETAIL, getMapDetail)
}
