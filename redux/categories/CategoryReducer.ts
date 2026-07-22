import { ICategoryTypes, Actions } from "./ICategoryTypes"

const INITIAL_STATE: CategoryState = {
  categoryList: [],
  loading: false,
  musicCategoryList: [],
  musicCategoryLoading: false,
  songsList: [],
  songsLoading: false,
  allSongs: [],
}

export const CategoryReducer = (state = INITIAL_STATE, actions: Actions) => {
  switch (actions.type) {
    case ICategoryTypes.CATEGORIES_LOAD_PROGRESS:
      return {
        ...state,
        loading: true,
      }

    case ICategoryTypes.CATEGORIES_LOAD_SUCCESS:
      return {
        ...state,
        loading: false,
        categoryList: [...actions.payload],
      }

    case ICategoryTypes.CATEGORIES_LOAD_FAILED:
      return {
        ...state,
        loading: false,
      }

    case ICategoryTypes.SET_MUSIC_CATEGORIES_LOADING:
      return {
        ...state,
        loading: actions.payload,
      }
    case ICategoryTypes.SET_MUSIC_CATEGORIES:
      return {
        ...state,
        musicCategoryList: actions.payload.categories,
        allSongs: actions.payload.songs,
      }
    case ICategoryTypes.SET_SONGS:
      return {
        ...state,
        songsList: actions.payload,
      }
    case ICategoryTypes.SET_SONGS_LOADING:
      return {
        ...state,
        songsLoading: actions.payload,
      }

    default:
      return state
  }
}
