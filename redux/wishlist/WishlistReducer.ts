import { Actions, WishlistTypes } from "./WishlistActionsTypes"

const INITIAL_STATE = {
  loading: false,
  data: [],
  wishlist: [],
  wishlistAlbums: [],
  searchText: "",
  mapDetail: { latitudeDelta: 1, longitudeDelta: 1, zoomNumber: 4.5 },
}

export const WishlistReducer = (state = INITIAL_STATE, actions: Actions) => {
  switch (actions.type) {
    case WishlistTypes.ADD_TO_WISHLIST:
      return {
        ...state,
      }

    case WishlistTypes.ADD_TO_WISHLIST_SUCCESS:
      return {
        ...state,
        loading: false,
        data: actions.payload,
      }

    case WishlistTypes.ADD_TO_WISHLIST_FAILED:
      return {
        ...state,
        loading: false,
      }
    case WishlistTypes.GET_MY_WISHLIST:
      return {
        ...state,
        loading: true,
      }
    case WishlistTypes.SET_MY_WISHLIST:
      return {
        ...state,
        loading: false,
        data: actions.payload,
      }

    case WishlistTypes.SET_WISHLIST_LOADING:
      return {
        ...state,
        loading: actions.payload,
      }

    case WishlistTypes.GET_WISHLIST:
      return {
        ...state,
        loading: true,
      }
    case WishlistTypes.SET_WISHLIST:
      return {
        ...state,
        loading: false,
        wishlist: actions.payload,
      }
    case WishlistTypes.SET_SEARCH_TEXT:
      return {
        ...state,
        searchText: actions.payload,
      }
    case WishlistTypes.SET_WISHLIST_ALBUMS:
      return {
        ...state,
        wishlistAlbums: actions.payload,
        loading: false,
      }
    case WishlistTypes.GET_WISHLIST_ALBUMS:
      return {
        ...state,
        loading: true,
      }
    case WishlistTypes.RESET_WISHLIST_ALBUMS:
      return {
        ...state,
        wishlistAlbums: [],
      }
    case WishlistTypes.DELETE_WISHLIST_FROM_STORE:
      return {
        ...state,
        wishlist: state.wishlist.filter(
          (item) => item?.wishlist_album_id !== actions.payload.wishlist_album_id,
        ),
      }
    case WishlistTypes.SET_MAP_DETAIL:
      return {
        ...state,
        mapDetail: actions.payload,
      }
    default:
      return state
  }
}
