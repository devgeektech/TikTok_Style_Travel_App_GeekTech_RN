import { Actions, SpotProfileActions } from "./SpotProfileActionsTypes"

export function getCountries(): Actions {
  return {
    type: SpotProfileActions.GET_COUNTRIES,
  }
}
export function setSpotProfileLoading(payload): Actions {
  return {
    type: SpotProfileActions.SET_SPOT_PROFILE_LOADING,
    payload,
  }
}
export function setCountries(payload): Actions {
  return {
    type: SpotProfileActions.SET_COUNTRIES,
    payload,
  }
}
export function getRegions(payload): Actions {
  return {
    type: SpotProfileActions.GET_REGIONS,
    payload,
  }
}
export function setRegions(payload): Actions {
  return {
    type: SpotProfileActions.SET_REGIONS,
    payload,
  }
}
export function resetRegions(): Actions {
  return {
    type: SpotProfileActions.RESET_REGIONS,
  }
}

export function getCities(payload): Actions {
  return {
    type: SpotProfileActions.GET_CITIES,
    payload,
  }
}
export function setCities(payload): Actions {
  return {
    type: SpotProfileActions.SET_CITIES,
    payload,
  }
}
export function resetCities(): Actions {
  return {
    type: SpotProfileActions.RESET_CITIES,
  }
}
export function getCountriesPopularDestinations(payload): Actions {
  return {
    type: SpotProfileActions.GET_COUNTRIES_POPULAR_DESTINATIONS,
    payload,
  }
}
export function setCountriesPopularDestinations(payload): Actions {
  return {
    type: SpotProfileActions.SET_COUNTRIES_POPULAR_DESTINATIONS,
    payload,
  }
}

export function getCitiesPopularAttractions(payload): Actions {
  return {
    type: SpotProfileActions.GET_CITIES_POPULAR_ATTRACTIONS,
    payload,
  }
}
export function setCitiesPopularAttractions(payload): Actions {
  return {
    type: SpotProfileActions.SET_CITIES_POPULAR_ATTRACTIONS,
    payload,
  }
}

export function getRegionsPopularDestinations(payload): Actions {
  return {
    type: SpotProfileActions.GET_REGIONS_POPULAR_DESTINATIONS,
    payload,
  }
}
export function setRegionsPopularDestinations(payload): Actions {
  return {
    type: SpotProfileActions.SET_REGIONS_POPULAR_DESTINATIONS,
    payload,
  }
}

export function getProvincePopularDestinations(payload): Actions {
  return {
    type: SpotProfileActions.GET_PROVINCE_POPULAR_DESTINATIONS,
    payload,
  }
}
export function setProvincePopularDestinations(payload): Actions {
  return {
    type: SpotProfileActions.SET_PROVINCE_POPULAR_DESTINATIONS,
    payload,
  }
}

export function getCountryCountryRegions(payload): Actions {
  return {
    type: SpotProfileActions.GET_COUNTRY_COUNTRY_REGIONS,
    payload,
  }
}
export function setCountryCountryRegions(payload): Actions {
  return {
    type: SpotProfileActions.SET_COUNTRY_COUNTRY_REGIONS,
    payload,
  }
}

export function getRegionCountryRegions(payload): Actions {
  return {
    type: SpotProfileActions.GET_REGION_COUNTRY_REGIONS,
    payload,
  }
}
export function setRegionCountryRegions(payload): Actions {
  return {
    type: SpotProfileActions.SET_REGION_COUNTRY_REGIONS,
    payload,
  }
}

export function getProvinceCountryRegions(payload): Actions {
  return {
    type: SpotProfileActions.GET_PROVINCE_COUNTRY_REGIONS,
    payload,
  }
}
export function setProvinceCountryRegions(payload): Actions {
  return {
    type: SpotProfileActions.SET_PROVINCE_COUNTRY_REGIONS,
    payload,
  }
}
export function getPlaceSpotProfile(payload): Actions {
  return {
    type: SpotProfileActions.GET_PLACE_SPOT_PROFILE,
    payload,
  }
}
export function setPlaceSpotProfile(payload): Actions {
  return {
    type: SpotProfileActions.SET_PLACE_SPOT_PROFILE,
    payload,
  }
}
export function reSetPlaceSpotProfile(): Actions {
  return {
    type: SpotProfileActions.RESET_PLACE_SPOT_PROFILE,
  }
}

export function getCountryTopTravellers(payload): Actions {
  return {
    type: SpotProfileActions.GET_COUNTRY_TOP_TRAVELLERS,
    payload,
  }
}
export function setCountryTopTravellers(payload): Actions {
  return {
    type: SpotProfileActions.SET_COUNTRY_TOP_TRAVELLERS,
    payload,
  }
}
export function setTravellersLoading(payload): Actions {
  return {
    type: SpotProfileActions.SET_TRAVELLERS_LOADING,
    payload,
  }
}

export function getRegionTopTravellers(payload): Actions {
  return {
    type: SpotProfileActions.GET_REGION_TOP_TRAVELLERS,
    payload,
  }
}
export function setRegionTopTravellers(payload): Actions {
  return {
    type: SpotProfileActions.SET_REGION_TOP_TRAVELLERS,
    payload,
  }
}

export function getProvinceTopTravellers(payload): Actions {
  return {
    type: SpotProfileActions.GET_PROVINCE_TOP_TRAVELLERS,
    payload,
  }
}
export function setProvinceTopTravellers(payload): Actions {
  return {
    type: SpotProfileActions.SET_PROVINCE_TOP_TRAVELLERS,
    payload,
  }
}

export function getCityTopTravellers(payload): Actions {
  return {
    type: SpotProfileActions.GET_CITY_TOP_TRAVELLERS,
    payload,
  }
}
export function setCityTopTravellers(payload): Actions {
  return {
    type: SpotProfileActions.SET_CITY_TOP_TRAVELLERS,
    payload,
  }
}
export function getSpotProfileCategoryReel(payload): Actions {
  return {
    type: SpotProfileActions.GET_SPOT_PROFILE_CATEGORY_REEL,
    payload,
  }
}

export function setWishlistCountriesPopularDestinations(payload): Actions {
  return {
    type: SpotProfileActions.SET_WISHLIST_COUNTRIES_POPULAR_DESTINATIONS,
    payload,
  }
}

export function setWishlistCountryCountryRegions(payload): Actions {
  return {
    type: SpotProfileActions.SET_WISHLIST_COUNTRY_COUNTRY_REGIONS,
    payload,
  }
}
export function setWishlistCountryTopTravellers(payload): Actions {
  return {
    type: SpotProfileActions.SET_WISHLIST_COUNTRY_TOP_TRAVELLERS,
    payload,
  }
}

export function setWishlistRegionsPopularDestinations(payload): Actions {
  return {
    type: SpotProfileActions.SET_WISHLIST_REGIONS_POPULAR_DESTINATIONS,
    payload,
  }
}

export function setWishlistRegionTopTravellers(payload): Actions {
  return {
    type: SpotProfileActions.SET_WISHLIST_REGION_TOP_TRAVELLERS,
    payload,
  }
}

export function setWishlistRegionCountryRegions(payload): Actions {
  return {
    type: SpotProfileActions.SET_WISHLIST_REGION_COUNTRY_REGIONS,
    payload,
  }
}

export function setWishlistProvincePopularDestinations(payload): Actions {
  return {
    type: SpotProfileActions.SET_WISHLIST_PROVINCE_POPULAR_DESTINATIONS,
    payload,
  }
}

export function setWishlistProvinceCountryRegions(payload): Actions {
  return {
    type: SpotProfileActions.SET_WISHLIST_PROVINCE_COUNTRY_REGIONS,
    payload,
  }
}

export function setWishlistProvinceTopTravellers(payload): Actions {
  return {
    type: SpotProfileActions.SET_WISHLIST_PROVINCE_TOP_TRAVELLERS,
    payload,
  }
}

export function setWishlistCityTopTravellers(payload): Actions {
  return {
    type: SpotProfileActions.SET_WISHLIST_CITY_TOP_TRAVELLERS,
    payload,
  }
}

export function setWishlistCitiesPopularAttractions(payload): Actions {
  return {
    type: SpotProfileActions.SET_WISHLIST_CITIES_POPULAR_ATTRACTIONS,
    payload,
  }
}
export function setProfileCountriesPopularDestinations(payload): Actions {
  return {
    type: SpotProfileActions.SET_PROFILE_COUNTRIES_POPULAR_DESTINATIONS,
    payload,
  }
}

export function setProfileCountryCountryRegions(payload): Actions {
  return {
    type: SpotProfileActions.SET_PROFILE_COUNTRY_COUNTRY_REGIONS,
    payload,
  }
}
export function setProfileCountryTopTravellers(payload): Actions {
  return {
    type: SpotProfileActions.SET_PROFILE_COUNTRY_TOP_TRAVELLERS,
    payload,
  }
}

export function setProfileRegionsPopularDestinations(payload): Actions {
  return {
    type: SpotProfileActions.SET_PROFILE_REGIONS_POPULAR_DESTINATIONS,
    payload,
  }
}

export function setProfileRegionTopTravellers(payload): Actions {
  return {
    type: SpotProfileActions.SET_PROFILE_REGION_TOP_TRAVELLERS,
    payload,
  }
}

export function setProfileRegionCountryRegions(payload): Actions {
  return {
    type: SpotProfileActions.SET_PROFILE_REGION_COUNTRY_REGIONS,
    payload,
  }
}

export function setProfileProvincePopularDestinations(payload): Actions {
  return {
    type: SpotProfileActions.SET_PROFILE_PROVINCE_POPULAR_DESTINATIONS,
    payload,
  }
}

export function setProfileProvinceCountryRegions(payload): Actions {
  return {
    type: SpotProfileActions.SET_PROFILE_PROVINCE_COUNTRY_REGIONS,
    payload,
  }
}

export function setProfileProvinceTopTravellers(payload): Actions {
  return {
    type: SpotProfileActions.SET_PROFILE_PROVINCE_TOP_TRAVELLERS,
    payload,
  }
}

export function setProfileCityTopTravellers(payload): Actions {
  return {
    type: SpotProfileActions.SET_PROFILE_CITY_TOP_TRAVELLERS,
    payload,
  }
}

export function setProfileCitiesPopularAttractions(payload): Actions {
  return {
    type: SpotProfileActions.SET_PROFILE_CITIES_POPULAR_ATTRACTIONS,
    payload,
  }
}
export function setCityPopularAttractionLoading(payload): Actions {
  return {
    type: SpotProfileActions.SET_CITY_POPULAR_ATTRACTION_LOADING,
    payload,
  }
}
export function resetCityPopularAttraction(): Actions {
  return {
    type: SpotProfileActions.RESET_CITY_POPULAR_ATTRACTION,
  }
}
export function getContinents(): Actions {
  return {
    type: SpotProfileActions.GET_CONTINENTS,
  }
}
export function setContinents(payload): Actions {
  return {
    type: SpotProfileActions.SET_CONTINENTS,
    payload,
  }
}
export function setContinentsLoading(payload): Actions {
  return {
    type: SpotProfileActions.SET_CONTINENTS_LOADING,
    payload,
  }
}

export function spotProfilePostLikeDislike(payload): Actions {
  return {
    type: SpotProfileActions.SPOT_PROFILE_POST_LIKE_DISLIKE,
    payload,
  }
}

export function setCountriesRefreshLoading(payload): Actions {
  return {
    type: SpotProfileActions.SET_COUNTRIES_REFRESH_LOADING,
    payload,
  }
}
export function refreshCountries(): Actions {
  return {
    type: SpotProfileActions.COUNTRIES_REFRESH,
  }
}
export function getMinPrice(payload): Actions {
  return {
    type: SpotProfileActions.GET_MIN_PRICE,
    payload,
  }
}
export function getBookingUrl(payload): Actions {
  return {
    type: SpotProfileActions.GET_BOOKING_URL,
    payload,
  }
}
export function setMinPrice(payload): Actions {
  return {
    type: SpotProfileActions.SET_MIN_PRICE,
    payload,
  }
}
export function setBookingData(payload): Actions {
  return {
    type: SpotProfileActions.SET_BOOKING_DATA,
    payload,
  }
}

export function getCitiesPopularTopAttractions(payload): Actions {
  return {
    type: SpotProfileActions.GET_CITIES_POPULAR_TOP_ATTRACTIONS,
    payload,
  }
}
export function setCitiesPopularTopAttractions(payload): Actions {
  return {
    type: SpotProfileActions.SET_CITIES_POPULAR_TOP_ATTRACTIONS,
    payload,
  }
}
export function updateCitiesPopular(payload): Actions {
  return {
    type: SpotProfileActions.UPDATE_CITIES_POPULAR,
    payload,
  }
}
export function setUpdateCitiesPopular(payload): Actions {
  return {
    type: SpotProfileActions.SET_UPDATE_CITIES_POPULAR,
    payload,
  }
}
