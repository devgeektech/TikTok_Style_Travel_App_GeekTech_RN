export enum ICategoryTypes {
  CATEGORIES_LOAD_PROGRESS = "[CATEGORY] CATEGORIES_LOAD_PROGRESS",
  CATEGORIES_LOAD_SUCCESS = "[CATEGORY] CATEGORIES_LOAD_SUCCESS",
  CATEGORIES_LOAD_FAILED = "[CATEGORY] CATEGORIES_LOAD_FAILED",
  GET_MUSIC_CATEGORIES = "[MUSIC_CATEGORY] GET_MUSIC_CATEGORIES",
  SET_MUSIC_CATEGORIES = "[MUSIC_CATEGORY] SET_MUSIC_CATEGORIES",
  SET_MUSIC_CATEGORIES_LOADING = "[MUSIC_CATEGORY] SET_MUSIC_CATEGORIES_LOADING",
  GET_SONGS = "[SONGS] GET_SONGS",
  SET_SONGS = "[SONGS] SET_SONGS",
  SET_SONGS_LOADING = "[SONGS] SET_SONGS_LOADING",
}

export interface ICategoryState {
  progress: boolean
  success: boolean
  failed: boolean
  category: Array<Object>
}

export interface CategoryProgress {
  type: ICategoryTypes.CATEGORIES_LOAD_PROGRESS
}

export interface CategorySucess {
  type: ICategoryTypes.CATEGORIES_LOAD_SUCCESS
  payload: Array<Object>
}

export interface CategoryFailed {
  type: ICategoryTypes.CATEGORIES_LOAD_FAILED
}
export interface GET_MUSIC_CATEGORIES {
  type: ICategoryTypes.GET_MUSIC_CATEGORIES
}
export interface SET_MUSIC_CATEGORIES {
  type: ICategoryTypes.SET_MUSIC_CATEGORIES
  payload
}
export interface SET_MUSIC_CATEGORIES_LOADING {
  type: ICategoryTypes.SET_MUSIC_CATEGORIES_LOADING
  payload
}
export interface GET_SONGS {
  type: ICategoryTypes.GET_SONGS
  payload
}
export interface SET_SONGS {
  type: ICategoryTypes.SET_SONGS
  payload
}
export interface SET_SONGS_LOADING {
  type: ICategoryTypes.SET_SONGS_LOADING
  payload
}

export type Actions =
  | CategoryProgress
  | CategorySucess
  | CategoryFailed
  | GET_MUSIC_CATEGORIES
  | SET_MUSIC_CATEGORIES
  | SET_MUSIC_CATEGORIES_LOADING
  | SET_SONGS_LOADING
  | SET_SONGS
  | GET_SONGS
