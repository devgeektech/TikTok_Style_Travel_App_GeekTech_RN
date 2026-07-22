import { Actions, WishlistTypes } from "./WishlistActionsTypes"

export function addOrRemoveWishlist(payload): Actions {
  return {
    type: WishlistTypes.ADD_TO_WISHLIST,
    payload,
  }
}

export function wishlistSuccess(payload): Actions {
  return {
    type: WishlistTypes.ADD_TO_WISHLIST_SUCCESS,
    payload,
  }
}

export function wishlistFailed(): Actions {
  return {
    type: WishlistTypes.ADD_TO_WISHLIST_FAILED,
  }
}

export function setWishlistLoading(payload): Actions {
  return {
    type: WishlistTypes.SET_WISHLIST_LOADING,
    payload,
  }
}
export function getWishlistsData(): Actions {
  return {
    type: WishlistTypes.GET_MY_WISHLIST,
  }
}
export function setMyWishlist(payload): Actions {
  return {
    type: WishlistTypes.SET_MY_WISHLIST,
    payload,
  }
}
export function getWishlist(): Actions {
  return {
    type: WishlistTypes.GET_WISHLIST,
  }
}
export function setWishlist(payload): Actions {
  return {
    type: WishlistTypes.SET_WISHLIST,
    payload,
  }
}
export function setSearchText(payload): Actions {
  return {
    type: WishlistTypes.SET_SEARCH_TEXT,
    payload,
  }
}
export function setWishlistAlbums(payload): Actions {
  return {
    type: WishlistTypes.SET_WISHLIST_ALBUMS,
    payload,
  }
}
export function getWishlistAlbums(payload): Actions {
  return {
    type: WishlistTypes.GET_WISHLIST_ALBUMS,
    payload,
  }
}
export function resetWishlistAlbums(): Actions {
  return {
    type: WishlistTypes.RESET_WISHLIST_ALBUMS,
  }
}

export function deleteWishlist(payload): Actions {
  return {
    type: WishlistTypes.DELETE_WISHLIST,
    payload,
  }
}

export function deleteWishlistFromStore(payload): Actions {
  return {
    type: WishlistTypes.DELETE_WISHLIST_FROM_STORE,
    payload,
  }
}

export function setMapDetail(payload): Actions {
  return {
    type: WishlistTypes.SET_MAP_DETAIL,
    payload,
  }
}
export function getMapDetail(payload): Actions {
  return {
    type: WishlistTypes.GET_MAP_DETAIL,
    payload,
  }
}
