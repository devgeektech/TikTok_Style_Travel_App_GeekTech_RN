import { Actions, SpotProfileActions } from "./SpotProfileActionsTypes"

import { CIVITATIS_ENDPOINT, SPOT_PROFILE } from "@api/Endpoint"
import { axiosInstance, civitatisInstance } from "@api/axios"
import { call, put, takeLatest, select, all, takeEvery } from "redux-saga/effects"

import {
  setCountries,
  setSpotProfileLoading,
  setRegions,
  setCities,
  setCountriesPopularDestinations,
  setCitiesPopularAttractions,
  setRegionsPopularDestinations,
  setProvincePopularDestinations,
  setCountryCountryRegions,
  setRegionCountryRegions,
  setProvinceCountryRegions,
  setPlaceSpotProfile,
  setCountryTopTravellers,
  setTravellersLoading,
  setRegionTopTravellers,
  setProvinceTopTravellers,
  setCityTopTravellers,
  setWishlistCountriesPopularDestinations,
  setWishlistCountryCountryRegions,
  setWishlistCountryTopTravellers,
  setWishlistRegionsPopularDestinations,
  setWishlistRegionCountryRegions,
  setWishlistRegionTopTravellers,
  setWishlistProvincePopularDestinations,
  setWishlistProvinceCountryRegions,
  setWishlistProvinceTopTravellers,
  setWishlistCityTopTravellers,
  setWishlistCitiesPopularAttractions,
  setProfileCountriesPopularDestinations,
  setProfileCountryCountryRegions,
  setProfileCountryTopTravellers,
  setProfileRegionsPopularDestinations,
  setProfileRegionCountryRegions,
  setProfileRegionTopTravellers,
  setProfileProvincePopularDestinations,
  setProfileProvinceCountryRegions,
  setProfileProvinceTopTravellers,
  setProfileCityTopTravellers,
  setProfileCitiesPopularAttractions,
  setCityPopularAttractionLoading,
  setContinents,
  setContinentsLoading,
  setCountriesRefreshLoading,
  setMinPrice,
  setBookingData,
  setCitiesPopularTopAttractions,
  setUpdateCitiesPopular,
} from "./SpotProfileActions"
import { setLoading, setSearchUserLoading } from "@redux/user/UserActions"
import {
  getReferenceAirportForPlace,
  getLeftTitleForPlace,
  getSpotScreenName,
} from "@helpers/UtilsHelper"
import { setTrendingNowContent, setTrendingNowLoading } from "../posts/PostActions"
import NavigationService from "@navigation/NavigationService"
import { UserSelector } from "@redux/user/UserSelector"
import { routesSelector } from "@redux/route/RoutesSelector"
import { enviornment } from "@helpers/config"
import StorageHelper from "@helpers/StorageHelper"
function* getCountries(actions: any) {
  try {
    const res = yield call(axiosInstance.get, SPOT_PROFILE.GET_COUNTRIES)
    const { data = [] } = res || {}
    yield put(setCountries(data))
  } catch (err) {
    console.log("ERROR ===========> ", err)
    yield put(setSpotProfileLoading(false))
    alert("Unable to process your request!")
  }
}
function* getRegions(action: any) {
  let country_id = action.payload
  try {
    const res = yield call(axiosInstance.get, SPOT_PROFILE.GET_COUNTRY_REGIONS, {
      params: { country_id: country_id },
    })
    const { data = [] } = res || {}
    yield put(setRegions(data))
  } catch (err) {
    console.log("ERROR ===========> ", err)
    yield put(setSpotProfileLoading(false))
    alert("Unable to process your request!")
  }
}
function* getCities(action: any) {
  let region_id = action.payload
  try {
    const res = yield call(axiosInstance.get, SPOT_PROFILE.GET_REGION_CITIES, {
      params: { region_id: region_id },
    })
    const { data = [] } = res || {}
    yield put(setCities(data))
  } catch (err) {
    console.log("ERROR ===========> ", err)
    yield put(setSpotProfileLoading(false))
    alert("Unable to process your request!")
  }
}

function* getCountryPopularDestinations(action: any) {
  let country_id = action.payload
  try {
    const res = yield call(axiosInstance.get, SPOT_PROFILE.GET_COUNTRY_POPULAR_DESTINATIONS, {
      params: { country_id: country_id },
    })
    const { data = [] } = res || {}
    const bottomRouteName = yield select(routesSelector.bottomRouteName)
    console.log("bottomRouteName ", bottomRouteName)
    yield put(setSpotProfileLoading(false))
    if (bottomRouteName == "DiscoverStack") {
      yield put(setCountriesPopularDestinations(data))
    } else if (bottomRouteName == "WishListStack") {
      yield put(setWishlistCountriesPopularDestinations(data))
    } else if (bottomRouteName == "ProfileStack") {
      yield put(setProfileCountriesPopularDestinations(data))
    }
  } catch (err) {
    console.log("ERROR ===========> ", err)
    yield put(setSpotProfileLoading(false))
    alert("Unable to process your request!")
  }
}
function* getCityPopularAttractions(action: any) {
  let cityDetail = action.payload
  // console.log("citydetail ", cityDetail)
  yield put(setCityPopularAttractionLoading(true))
  try {
    const res = yield call(axiosInstance.post, SPOT_PROFILE.GET_CITY_POPULAR_ATTRACTIONS, {
      cityDetail: cityDetail,
    })
    const { data = [] } = res || {}

    const bottomRouteName = yield select(routesSelector.bottomRouteName)

    if (bottomRouteName == "DiscoverStack") {
      yield put(setCityPopularAttractionLoading(false))
      yield put(setCitiesPopularAttractions(data))
    } else if (bottomRouteName == "WishListStack") {
      yield put(setCityPopularAttractionLoading(false))
      yield put(setWishlistCitiesPopularAttractions(data))
    } else if (bottomRouteName == "ProfileStack") {
      yield put(setCityPopularAttractionLoading(false))
      yield put(setProfileCitiesPopularAttractions(data))
    }
  } catch (err) {
    console.log("ERROR ===========> ", err)
    yield put(setCityPopularAttractionLoading(false))
    alert("Unable to process your request!")
  }
}

function* getRegionPopularDestinations(action: any) {
  let region_id = action.payload
  try {
    const res = yield call(axiosInstance.get, SPOT_PROFILE.GET_REGION_POPULAR_DESTINATIONS, {
      params: { region_id: region_id },
    })
    const { data = [] } = res || {}

    const bottomRouteName = yield select(routesSelector.bottomRouteName)
    yield put(setSpotProfileLoading(false))
    if (bottomRouteName == "DiscoverStack") {
      yield put(setRegionsPopularDestinations(data))
    } else if (bottomRouteName == "WishListStack") {
      yield put(setWishlistRegionsPopularDestinations(data))
    } else if (bottomRouteName == "ProfileStack") {
      yield put(setProfileRegionsPopularDestinations(data))
    }
  } catch (err) {
    console.log("ERROR ===========> ", err)
    yield put(setSpotProfileLoading(false))
    alert("Unable to process your request!")
  }
}
function* getProvincePopularDestinations(action: any) {
  let province_id = action.payload
  try {
    const res = yield call(axiosInstance.get, SPOT_PROFILE.GET_PROVINCE_POPULAR_DESTINATIONS, {
      params: { province_id: province_id },
    })
    const { data = [] } = res || {}
    const bottomRouteName = yield select(routesSelector.bottomRouteName)
    yield put(setSpotProfileLoading(false))
    if (bottomRouteName == "DiscoverStack") {
      yield put(setProvincePopularDestinations(data))
    } else if (bottomRouteName == "WishListStack") {
      yield put(setWishlistProvincePopularDestinations(data))
    } else if (bottomRouteName == "ProfileStack") {
      yield put(setProfileProvincePopularDestinations(data))
    }
  } catch (err) {
    console.log("ERROR ===========> ", err)
    yield put(setSpotProfileLoading(false))
    alert("Unable to process your request!")
  }
}
function* getCountryCountryRegions(action: any) {
  let country_id = action.payload
  try {
    const res = yield call(axiosInstance.get, SPOT_PROFILE.GET_COUNTRY_COUNTRY_REGIONS, {
      params: { country_id: country_id },
    })
    const { data = [] } = res || {}
    const bottomRouteName = yield select(routesSelector.bottomRouteName)
    yield put(setSpotProfileLoading(false))
    if (bottomRouteName == "DiscoverStack") {
      yield put(setCountryCountryRegions(data))
    } else if (bottomRouteName == "WishListStack") {
      yield put(setWishlistCountryCountryRegions(data))
    } else if (bottomRouteName == "ProfileStack") {
      yield put(setProfileCountryCountryRegions(data))
    }
  } catch (err) {
    console.log("ERROR ===========> ", err)
    yield put(setSpotProfileLoading(false))
    alert("Unable to process your request!")
  }
}
function* getRegionsCountryRegions(action: any) {
  let region_id = action.payload
  try {
    const res = yield call(axiosInstance.get, SPOT_PROFILE.GET_REGION_COUNTRY_REGIONS, {
      params: { region_id: region_id },
    })
    const { data = [] } = res || {}
    const bottomRouteName = yield select(routesSelector.bottomRouteName)
    yield put(setSpotProfileLoading(false))
    if (bottomRouteName == "DiscoverStack") {
      yield put(setRegionCountryRegions(data))
    } else if (bottomRouteName == "WishListStack") {
      yield put(setWishlistRegionCountryRegions(data))
    } else if (bottomRouteName == "ProfileStack") {
      yield put(setProfileRegionCountryRegions(data))
    }
  } catch (err) {
    console.log("ERROR ===========> ", err)
    yield put(setSpotProfileLoading(false))
    alert("Unable to process your request!")
  }
}
function* getProvinceCountryRegions(action: any) {
  let province_id = action.payload
  try {
    const res = yield call(axiosInstance.get, SPOT_PROFILE.GET_PROVINCE_COUNTRY_REGIONS, {
      params: { province_id: province_id },
    })
    const { data = [] } = res || {}
    const bottomRouteName = yield select(routesSelector.bottomRouteName)
    yield put(setSpotProfileLoading(false))
    if (bottomRouteName == "DiscoverStack") {
      yield put(setProvinceCountryRegions(data))
    } else if (bottomRouteName == "WishListStack") {
      yield put(setWishlistProvinceCountryRegions(data))
    } else if (bottomRouteName == "ProfileStack") {
      yield put(setProfileProvinceCountryRegions(data))
    }
  } catch (err) {
    console.log("ERROR ===========> ", err)
    yield put(setSpotProfileLoading(false))
    alert("Unable to process your request!")
  }
}
function* getPlaceSpotProfile(action: any) {
  let data = action.payload
  let { place, isTrending } = data
  console.log("place param", { ...place })
  try {
    const language = yield select(UserSelector.userLanguage)
    yield put(setLoading(true))
    const res = yield call(axiosInstance.get, SPOT_PROFILE.GET_PLACE_SPOT_PROFILES, {
      params: { ...place },
    })
    const { data = {} } = res || {}
    console.log("data>>", data)
    const screenName = getSpotScreenName(data)
    yield put(setPlaceSpotProfile(data))
    yield put(setLoading(false))
    if (!isTrending) {
      if (screenName == "CitiesScreen") {
        yield put(setSpotProfileLoading(false))
        NavigationService.navigate("CitiesScreen", {
          country: data.city.country || {},
          city: data.city,
          region: data.city.region || {},
          province: data.city.province || {},
          leftTitle: getLeftTitleForPlace(data, language),
          reference_airport: getReferenceAirportForPlace(data),
          placeData: place,
        })
      } else if (screenName == "RegionsScreen") {
        yield put(setSpotProfileLoading(false))
        console.log("country ", data.region.country)
        NavigationService.navigate("RegionsScreen", {
          country: data.region.country || {},
          province: {},
          city: {},
          region: data.region,
          leftTitle: getLeftTitleForPlace(data, language),
          reference_airport: getReferenceAirportForPlace(data),
          placeData: place,
        })
      } else if (screenName == "SpotProfileScreen") {
        yield put(setSpotProfileLoading(false))
        NavigationService.navigate("SpotProfileScreen", { country: data.country, placeData: place })
      }
    }
  } catch (err) {
    console.log("ERROR ===========> ", err)
    yield put(setLoading(false))
    yield put(setSpotProfileLoading(false))
    alert("Unable to process your request!")
  }
}

function* getCountryTopTravellers(action: any) {
  let country_id = action.payload
  try {
    const res = yield call(axiosInstance.get, SPOT_PROFILE.GET_COUNTRY_TOP_TRAVELLERS, {
      params: { country_id: country_id },
    })
    const { data = [] } = res || {}
    const bottomRouteName = yield select(routesSelector.bottomRouteName)
    yield put(setSpotProfileLoading(false))
    if (bottomRouteName == "DiscoverStack") {
      yield put(setCountryTopTravellers(data))
    } else if (bottomRouteName == "WishListStack") {
      yield put(setWishlistCountryTopTravellers(data))
    } else if (bottomRouteName == "ProfileStack") {
      yield put(setProfileCountryTopTravellers(data))
    }
  } catch (err) {
    console.log("ERROR ===========> ", err)
    yield put(setTravellersLoading(false))
    alert("Unable to process your request!")
  }
}
function* getRegionTopTravellers(action: any) {
  let region_id = action.payload
  try {
    const res = yield call(axiosInstance.get, SPOT_PROFILE.GET_REGION_TOP_TRAVELLERS, {
      params: { region_id: region_id },
    })
    const { data = [] } = res || {}
    const bottomRouteName = yield select(routesSelector.bottomRouteName)
    yield put(setSpotProfileLoading(false))
    if (bottomRouteName == "DiscoverStack") {
      yield put(setRegionTopTravellers(data))
    } else if (bottomRouteName == "WishListStack") {
      yield put(setWishlistRegionTopTravellers(data))
    } else if (bottomRouteName == "ProfileStack") {
      yield put(setProfileRegionTopTravellers(data))
    }
  } catch (err) {
    console.log("ERROR ===========> ", err)
    yield put(setTravellersLoading(false))
    alert("Unable to process your request!")
  }
}
function* getProvinceTopTravellers(action: any) {
  let province_id = action.payload
  try {
    const res = yield call(axiosInstance.get, SPOT_PROFILE.GET_PROVINCE_TOP_TRAVELLERS, {
      params: { province_id: province_id },
    })
    console.log("top travellers province ", res.data)
    const { data = [] } = res || {}

    const bottomRouteName = yield select(routesSelector.bottomRouteName)

    if (bottomRouteName == "DiscoverStack") {
      yield put(setSpotProfileLoading(false))
      yield put(setProvinceTopTravellers(data))
    } else if (bottomRouteName == "WishListStack") {
      yield put(setSpotProfileLoading(false))
      yield put(setWishlistProvinceTopTravellers(data))
    } else if (bottomRouteName == "ProfileStack") {
      yield put(setSpotProfileLoading(false))
      yield put(setProfileProvinceTopTravellers(data))
    }
  } catch (err) {
    console.log("ERROR ===========> ", err)
    yield put(setTravellersLoading(false))
    alert("Unable to process your request!")
  }
}
function* getCityTopTravellers(action: any) {
  let city_id = action.payload
  try {
    const res = yield call(axiosInstance.get, SPOT_PROFILE.GET_CITY_TOP_TRAVELLERS, {
      params: { city_id: city_id },
    })
    const { data = [] } = res || {}
    const bottomRouteName = yield select(routesSelector.bottomRouteName)
    if (bottomRouteName == "DiscoverStack") {
      yield put(setTravellersLoading(false))
      yield put(setSpotProfileLoading(false))
      yield put(setCityTopTravellers(data))
    } else if (bottomRouteName == "WishListStack") {
      yield put(setTravellersLoading(false))
      yield put(setSpotProfileLoading(false))
      yield put(setWishlistCityTopTravellers(data))
    } else if (bottomRouteName == "ProfileStack") {
      yield put(setTravellersLoading(false))
      yield put(setSpotProfileLoading(false))
      yield put(setProfileCityTopTravellers(data))
    }
  } catch (err) {
    console.log("ERROR ===========> ", err)
    yield put(setTravellersLoading(false))
    yield put(setSpotProfileLoading(false))
    alert("Unable to process your request!")
  }
}

function* getSpotProfileCategoryReel(action: any) {
  try {
    yield put(setTrendingNowLoading(true))
    yield put(setSearchUserLoading(true))
    const { country_id, region_id, city_id, province_id, category_id } = action.payload
    const res = yield call(axiosInstance.get, SPOT_PROFILE.GET_SPOT_PROFILE_CATEGORY_REEL, {
      params: {
        country_id: country_id,
        region_id: region_id,
        city_id: city_id,
        province_id: province_id,
        category_id: category_id,
      },
    })
    const { data = [] } = res || {}
    yield put(setTrendingNowLoading(false))
    yield put(setSearchUserLoading(false))

    if (res.data.length > 0) {
      yield put(setTrendingNowContent(res.data))

      // NavigationService.navigate("CommunityDetailScreen", {
      //   communityItem: { posts: res.data },
      //   fromTrending: true,
      // })
      NavigationService.push("ContentViewScreen", {
        fromTrending: true,
        posts: res.data,
      })
      yield put(setSearchUserLoading(false))
    }
  } catch (err) {
    alert("Unable to process your request!")
    yield put(setTrendingNowLoading(false))
    yield put(setSearchUserLoading(false))
  }
}

function* getContinents() {
  try {
    yield put(setContinentsLoading(true))
    const res = yield call(axiosInstance.get, SPOT_PROFILE.GET_CONTINENTS)
    const { data = [] } = res || {}
    yield put(setContinentsLoading(false))
    yield put(setContinents(data))
  } catch (err) {
    console.log("Continents error ", err)
    yield put(setContinentsLoading(false))
  }
}

function* refreshCountries(actions: any) {
  try {
    yield put(setCountriesRefreshLoading(true))
    const res = yield call(axiosInstance.get, SPOT_PROFILE.GET_COUNTRIES)
    const { data = [] } = res || {}
    yield put(setCountries(data))
    yield put(setCountriesRefreshLoading(false))
  } catch (err) {
    yield put(setCountriesRefreshLoading(false))
  }
}

function* getMinPrice(actions: any) {
  try {
    yield put(setLoading(true))
    yield put(setMinPrice({ min: 0, link: "" }))
    yield put(setBookingData({}))
    const res = yield call(axiosInstance.get, SPOT_PROFILE.GET_MIN_PRICE, {
      params: actions.payload,
    })
    yield put(setLoading(false))
    if (res?.statusCode === 200) {
      yield put(setMinPrice(res.data))
      yield put(setBookingData(res.data.bookingData))
    } else {
      alert("Your request is failed!")
    }
  } catch (err: any) {
    console.log(err)
    alert(err.message)
    yield put(setLoading(false))
  }
}
function* getBookingUrl(actions: any) {
  try {
  } catch (err: any) {
    console.log(err)
    alert(err.message)
    yield put(setLoading(false))
  }
}

function* getCityPopularTopAttractions(action: any) {
  let city_id = action.payload
  yield put(setCityPopularAttractionLoading(true))
  try {
    const res = yield call(axiosInstance.get, SPOT_PROFILE.GET_CITY_POPULAR_TOP_ATTRACTIONS, {
      params: { city_id: city_id },
    })

    const { data = [] } = res || {}

    yield put(setCityPopularAttractionLoading(false))
    yield put(setCitiesPopularTopAttractions(data))
  } catch (err) {
    console.log("ERROR ===========> ", err)
    yield put(setCityPopularAttractionLoading(false))
    alert("Unable to process your request!")
  }
}

function* updateCityPopular(action: any) {
  let id = action.payload
  const payload = {
    city_id: id.toString(),
  }
  yield put(setCityPopularAttractionLoading(true))
  try {
    const res = yield call(axiosInstance.put, SPOT_PROFILE.UPDATE_CITY_POPULAR, payload)

    const { data = [] } = res || {}

    yield put(setCityPopularAttractionLoading(false))

    yield put(setUpdateCitiesPopular(data))
  } catch (err) {
    console.log("ERROR ===========> ", err)
    yield put(setCityPopularAttractionLoading(false))
    alert("Unable to process your request!")
  }
}

export function* SpotProfileSaga() {
  yield takeLatest(SpotProfileActions.GET_COUNTRIES, getCountries)
  yield takeLatest(SpotProfileActions.GET_REGIONS, getRegions)
  yield takeLatest(SpotProfileActions.GET_CITIES, getCities)
  yield takeLatest(
    SpotProfileActions.GET_COUNTRIES_POPULAR_DESTINATIONS,
    getCountryPopularDestinations,
  )
  yield takeLatest(SpotProfileActions.GET_CITIES_POPULAR_ATTRACTIONS, getCityPopularAttractions)
  yield takeLatest(
    SpotProfileActions.GET_REGIONS_POPULAR_DESTINATIONS,
    getRegionPopularDestinations,
  )
  yield takeLatest(
    SpotProfileActions.GET_PROVINCE_POPULAR_DESTINATIONS,
    getProvincePopularDestinations,
  )
  yield takeLatest(SpotProfileActions.GET_COUNTRY_COUNTRY_REGIONS, getCountryCountryRegions)
  yield takeLatest(SpotProfileActions.GET_REGION_COUNTRY_REGIONS, getRegionsCountryRegions)
  yield takeLatest(SpotProfileActions.GET_PROVINCE_COUNTRY_REGIONS, getProvinceCountryRegions)
  yield takeLatest(SpotProfileActions.GET_PLACE_SPOT_PROFILE, getPlaceSpotProfile)
  yield takeLatest(SpotProfileActions.GET_COUNTRY_TOP_TRAVELLERS, getCountryTopTravellers)
  yield takeLatest(SpotProfileActions.GET_REGION_TOP_TRAVELLERS, getRegionTopTravellers)
  yield takeLatest(SpotProfileActions.GET_PROVINCE_TOP_TRAVELLERS, getProvinceTopTravellers)
  yield takeLatest(SpotProfileActions.GET_CITY_TOP_TRAVELLERS, getCityTopTravellers)
  yield takeLatest(SpotProfileActions.GET_SPOT_PROFILE_CATEGORY_REEL, getSpotProfileCategoryReel)
  yield takeLatest(SpotProfileActions.GET_CONTINENTS, getContinents)
  yield takeLatest(SpotProfileActions.COUNTRIES_REFRESH, refreshCountries)
  yield takeLatest(SpotProfileActions.GET_MIN_PRICE, getMinPrice)
  yield takeLatest(SpotProfileActions.GET_BOOKING_URL, getBookingUrl)
  yield takeLatest(
    SpotProfileActions.GET_CITIES_POPULAR_TOP_ATTRACTIONS,
    getCityPopularTopAttractions,
  )
  yield takeLatest(SpotProfileActions.UPDATE_CITIES_POPULAR, updateCityPopular)
}
