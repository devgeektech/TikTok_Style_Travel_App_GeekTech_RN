import { Actions, ICategoryTypes } from "./ICategoryTypes"

export function categoryProgress(): Actions {
  return {
    type: ICategoryTypes.CATEGORIES_LOAD_PROGRESS,
  }
}

export function categorySuccess(payload): Actions {
  return {
    type: ICategoryTypes.CATEGORIES_LOAD_SUCCESS,
    payload,
  }
}

export function categoryFailed(): Actions {
  return {
    type: ICategoryTypes.CATEGORIES_LOAD_FAILED,
  }
}

export function getMusicCategories(): Actions {
  return {
    type: ICategoryTypes.GET_MUSIC_CATEGORIES,
  }
}
export function setMusicCategories(payload): Actions {
  return {
    type: ICategoryTypes.SET_MUSIC_CATEGORIES,
    payload,
  }
}
export function setMusicCategoriesLoading(payload): Actions {
  return {
    type: ICategoryTypes.SET_MUSIC_CATEGORIES_LOADING,
    payload,
  }
}
export function getSongs(payload): Actions {
  return {
    type: ICategoryTypes.GET_SONGS,
    payload,
  }
}
export function setSongs(payload): Actions {
  return {
    type: ICategoryTypes.SET_SONGS,
    payload,
  }
}
export function setSongsLoading(payload): Actions {
  return {
    type: ICategoryTypes.SET_SONGS_LOADING,
    payload,
  }
}
