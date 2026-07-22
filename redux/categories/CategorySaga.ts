import { call, put, takeLatest } from "redux-saga/effects"

import { categories } from "@api/Endpoint"
import { axiosInstance } from "@api/axios"
import {
  categoryFailed,
  categorySuccess,
  setMusicCategories,
  setMusicCategoriesLoading,
  setSongs,
  setSongsLoading,
} from "./CategoryActions"
import { ICategoryTypes } from "./ICategoryTypes"

function* getAllCategories() {
  try {
    //fetch categories
    const response = yield call(axiosInstance.get, categories.GET_ALL)

    if (response?.data) {
      yield put(categorySuccess(response?.data))
    } else {
      alert("Unable to get categories")
      yield put(categoryFailed())
    }
  } catch (err) {
    //on failed
    alert("Something went wrong, please try again later")
    yield put(categoryFailed())
  }
}
function* getMusicCategories() {
  try {
    yield put(setMusicCategoriesLoading(true))
    const response = yield call(axiosInstance.get, categories.GET_MUSIC_CATEGORIES)

    if (response?.data) {
      yield put(setMusicCategories(response?.data))
      yield put(setMusicCategoriesLoading(false))
    } else {
      yield put(setMusicCategoriesLoading(false))
    }
  } catch (err) {
    yield put(setMusicCategoriesLoading(false))
  }
}
function* getSongs(action) {
  try {
    const { music_sub_category_id } = action.payload
    yield put(setSongsLoading(true))
    const response = yield call(axiosInstance.get, categories.GET_SONGS, {
      params: { music_sub_category_id: music_sub_category_id },
    })

    if (response?.data) {
      yield put(setSongs(response?.data))
      yield put(setSongsLoading(false))
    } else {
      yield put(setSongsLoading(false))
    }
  } catch (err) {
    yield put(setSongsLoading(false))
  }
}

export function* CategorySaga() {
  yield takeLatest(ICategoryTypes.CATEGORIES_LOAD_PROGRESS, getAllCategories)
  yield takeLatest(ICategoryTypes.GET_MUSIC_CATEGORIES, getMusicCategories)
  yield takeLatest(ICategoryTypes.GET_SONGS, getSongs)
}
