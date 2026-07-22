import { Actions, SpotProfileActions } from "./SpotProfileActionsTypes"

const INITIAL_STATE = {
  countries: [],
  countriesPopularDestinations: [],
  wishlistCountriesPopularDestinations: [],
  wishlistCitiesPopularAttractions: [],
  wishlistRegionsPopularDestinations: [],
  wishlistProvincePopularDestinations: [],
  wishlistCountryCountryRegions: [],
  wishlistRegionsCountryRegions: [],
  wishlistProvincesCountryRegions: [],
  wishlistCountryTopTravellers: [],
  wishlistRegionTopTravellers: [],
  wishlistProvinceTopTravellers: [],
  wishlistCityTopTravellers: [],
  profileCountriesPopularDestinations: [],
  regions: [],
  regionsPopularDestinations: [],
  profileRegionsPopularDestinations: [],
  cities: [],
  citiesPopularAttractions: [],
  profileCitiesPopularAttractions: [],
  provincePopularDestinations: [],
  profileProvincePopularDestinations: [],
  countryCountryRegions: [],
  profileCountryCountryRegions: [],
  regionsCountryRegions: [],
  profileRegionsCountryRegions: [],
  provincesCountryRegions: [],
  profileProvincesCountryRegions: [],
  loading: false,
  countryRegionsLoading: false,
  placeSpotProfile: {},
  countryTopTravellers: [],
  profileCountryTopTravellers: [],
  regionTopTravellers: [],
  profileRegionTopTravellers: [],
  provinceTopTravellers: [],
  profileProvinceTopTravellers: [],
  cityTopTravellers: [],
  profileCityTopTravellers: [],
  travellersLoading: false,
  cityPopularAttractionLoading: false,
  continentsLoading: false,
  continents: [],
  countriesRefreshing: false,
  minPrice: 0,
  link: "",
  bookingData: {},
  citiesPopularTopAttractions: [],
  updateCitiesPopular: [],
}

export const SpotProfileReducer = (state = INITIAL_STATE, action: Actions) => {
  switch (action.type) {
    case SpotProfileActions.GET_COUNTRIES:
      return {
        ...state,
        loading: true,
      }
    case SpotProfileActions.SET_SPOT_PROFILE_LOADING:
      let _state = { ...state }
      _state.loading = action.payload
      if (action.payload == false) {
        _state.countryRegionsLoading = action.payload
      }

      return _state

    case SpotProfileActions.SET_COUNTRIES:
      return {
        ...state,
        countries: action.payload,
        loading: false,
      }
    case SpotProfileActions.GET_REGIONS:
      return {
        ...state,
        loading: true,
      }
    case SpotProfileActions.SET_REGIONS:
      return {
        ...state,
        regions: action.payload,
        loading: false,
      }
    case SpotProfileActions.RESET_REGIONS:
      return {
        ...state,
        regions: [],
      }
    case SpotProfileActions.GET_CITIES:
      return {
        ...state,
        loading: true,
      }
    case SpotProfileActions.SET_CITIES:
      console.log("in action ", action.payload)
      return {
        ...state,
        cities: action.payload,
        loading: false,
      }
    case SpotProfileActions.RESET_CITIES:
      return {
        ...state,
        cities: [],
      }
    case SpotProfileActions.GET_COUNTRIES_POPULAR_DESTINATIONS:
      return {
        ...state,
        loading: true,
      }
    case SpotProfileActions.SET_COUNTRIES_POPULAR_DESTINATIONS:
      return {
        ...state,
        countriesPopularDestinations: action.payload,
        loading: false,
      }
    case SpotProfileActions.SET_WISHLIST_COUNTRIES_POPULAR_DESTINATIONS:
      return {
        ...state,
        wishlistCountriesPopularDestinations: action.payload,
        loading: false,
      }
    case SpotProfileActions.SET_PROFILE_COUNTRIES_POPULAR_DESTINATIONS:
      return {
        ...state,
        profileCountriesPopularDestinations: action.payload,
        loading: false,
      }
    case SpotProfileActions.GET_CITIES_POPULAR_ATTRACTIONS:
      return {
        ...state,
        loading: true,
      }
    case SpotProfileActions.SET_CITIES_POPULAR_ATTRACTIONS:
      return {
        ...state,
        citiesPopularAttractions: action.payload,
        loading: false,
      }
    case SpotProfileActions.SET_WISHLIST_CITIES_POPULAR_ATTRACTIONS:
      return {
        ...state,
        wishlistCitiesPopularAttractions: action.payload,
        loading: false,
        travellersLoading: false,
      }
    case SpotProfileActions.SET_PROFILE_CITIES_POPULAR_ATTRACTIONS:
      return {
        ...state,
        profileCitiesPopularAttractions: action.payload,
        loading: false,
      }
    case SpotProfileActions.GET_REGIONS_POPULAR_DESTINATIONS:
      return {
        ...state,
        loading: true,
      }
    case SpotProfileActions.SET_REGIONS_POPULAR_DESTINATIONS:
      return {
        ...state,
        regionsPopularDestinations: action.payload,
        loading: false,
      }
    case SpotProfileActions.SET_WISHLIST_REGIONS_POPULAR_DESTINATIONS:
      return {
        ...state,
        wishlistRegionsPopularDestinations: action.payload,
        loading: false,
      }
    case SpotProfileActions.SET_PROFILE_REGIONS_POPULAR_DESTINATIONS:
      return {
        ...state,
        profileRegionsPopularDestinations: action.payload,
        loading: false,
      }
    case SpotProfileActions.GET_PROVINCE_POPULAR_DESTINATIONS:
      return {
        ...state,
        loading: true,
      }
    case SpotProfileActions.SET_PROVINCE_POPULAR_DESTINATIONS:
      return {
        ...state,
        provincePopularDestinations: action.payload,
        loading: false,
      }
    case SpotProfileActions.SET_WISHLIST_PROVINCE_POPULAR_DESTINATIONS:
      return {
        ...state,
        wishlistProvincePopularDestinations: action.payload,
        loading: false,
      }
    case SpotProfileActions.SET_PROFILE_PROVINCE_POPULAR_DESTINATIONS:
      return {
        ...state,
        profileProvincePopularDestinations: action.payload,
        loading: false,
      }
    case SpotProfileActions.GET_COUNTRY_COUNTRY_REGIONS:
      return {
        ...state,
        countryRegionsLoading: true,
      }
    case SpotProfileActions.SET_COUNTRY_COUNTRY_REGIONS:
      return {
        ...state,
        countryCountryRegions: action.payload,
        countryRegionsLoading: false,
      }
    case SpotProfileActions.SET_WISHLIST_COUNTRY_COUNTRY_REGIONS:
      return {
        ...state,
        wishlistCountryCountryRegions: action.payload,
        countryRegionsLoading: false,
      }
    case SpotProfileActions.SET_PROFILE_COUNTRY_COUNTRY_REGIONS:
      return {
        ...state,
        profileCountryCountryRegions: action.payload,
        countryRegionsLoading: false,
      }

    case SpotProfileActions.GET_REGION_COUNTRY_REGIONS:
      return {
        ...state,
        countryRegionsLoading: true,
      }
    case SpotProfileActions.SET_REGION_COUNTRY_REGIONS:
      return {
        ...state,
        regionsCountryRegions: action.payload,
        countryRegionsLoading: false,
      }
    case SpotProfileActions.SET_WISHLIST_REGION_COUNTRY_REGIONS:
      return {
        ...state,
        wishlistRegionsCountryRegions: action.payload,
        countryRegionsLoading: false,
      }
    case SpotProfileActions.SET_PROFILE_REGION_COUNTRY_REGIONS:
      return {
        ...state,
        profileRegionsCountryRegions: action.payload,
        countryRegionsLoading: false,
      }

    case SpotProfileActions.GET_PROVINCE_COUNTRY_REGIONS:
      return {
        ...state,
        countryRegionsLoading: true,
      }
    case SpotProfileActions.SET_PROVINCE_COUNTRY_REGIONS:
      return {
        ...state,
        provincesCountryRegions: action.payload,
        countryRegionsLoading: false,
      }
    case SpotProfileActions.SET_WISHLIST_PROVINCE_COUNTRY_REGIONS:
      return {
        ...state,
        wishlistProvincesCountryRegions: action.payload,
        countryRegionsLoading: false,
      }
    case SpotProfileActions.SET_PROFILE_PROVINCE_COUNTRY_REGIONS:
      return {
        ...state,
        profileProvincesCountryRegions: action.payload,
        countryRegionsLoading: false,
      }
    case SpotProfileActions.GET_PLACE_SPOT_PROFILE:
      return {
        ...state,
        loading: true,
        placeSpotProfile: {},
      }
    case SpotProfileActions.SET_PLACE_SPOT_PROFILE:
      return {
        ...state,
        loading: false,
        placeSpotProfile: action.payload,
      }
    case SpotProfileActions.RESET_PLACE_SPOT_PROFILE:
      return {
        ...state,
        placeSpotProfile: {},
      }
    case SpotProfileActions.GET_COUNTRY_TOP_TRAVELLERS:
      return {
        ...state,
        travellersLoading: true,
      }
    case SpotProfileActions.GET_REGION_TOP_TRAVELLERS:
      return {
        ...state,
        travellersLoading: true,
      }
    case SpotProfileActions.SET_COUNTRY_TOP_TRAVELLERS:
      return {
        ...state,
        countryTopTravellers: action.payload,
        travellersLoading: false,
      }
    case SpotProfileActions.SET_WISHLIST_COUNTRY_TOP_TRAVELLERS:
      return {
        ...state,
        wishlistCountryTopTravellers: action.payload,
        travellersLoading: false,
      }
    case SpotProfileActions.SET_PROFILE_COUNTRY_TOP_TRAVELLERS:
      return {
        ...state,
        profileCountryTopTravellers: action.payload,
        travellersLoading: false,
      }
    case SpotProfileActions.SET_REGION_TOP_TRAVELLERS:
      return {
        ...state,
        regionTopTravellers: action.payload,
        travellersLoading: false,
      }
    case SpotProfileActions.SET_WISHLIST_REGION_TOP_TRAVELLERS:
      return {
        ...state,
        wishlistRegionTopTravellers: action.payload,
        travellersLoading: false,
      }
    case SpotProfileActions.SET_PROFILE_REGION_TOP_TRAVELLERS:
      return {
        ...state,
        profileRegionTopTravellers: action.payload,
        travellersLoading: false,
      }
    case SpotProfileActions.GET_PROVINCE_TOP_TRAVELLERS:
      return {
        ...state,

        travellersLoading: true,
      }
    case SpotProfileActions.SET_PROVINCE_TOP_TRAVELLERS:
      return {
        ...state,
        provinceTopTravellers: action.payload,
        travellersLoading: false,
      }
    case SpotProfileActions.SET_WISHLIST_PROVINCE_TOP_TRAVELLERS:
      return {
        ...state,
        wishlistProvinceTopTravellers: action.payload,
        travellersLoading: false,
      }
    case SpotProfileActions.SET_PROFILE_PROVINCE_TOP_TRAVELLERS:
      return {
        ...state,
        profileProvinceTopTravellers: action.payload,
        travellersLoading: false,
      }

    case SpotProfileActions.GET_CITY_TOP_TRAVELLERS:
      return {
        ...state,
        travellersLoading: true,
      }

    case SpotProfileActions.SET_CITY_TOP_TRAVELLERS:
      return {
        ...state,
        cityTopTravellers: action.payload,
        travellersLoading: false,
      }
    case SpotProfileActions.SET_WISHLIST_CITY_TOP_TRAVELLERS:
      return {
        ...state,
        wishlistCityTopTravellers: action.payload,
        travellersLoading: false,
      }
    case SpotProfileActions.SET_PROFILE_CITY_TOP_TRAVELLERS:
      return {
        ...state,
        profileCityTopTravellers: action.payload,
        travellersLoading: false,
      }
    case SpotProfileActions.SET_TRAVELLERS_LOADING:
      return {
        ...state,
        travellersLoading: action.payload,
      }
    case SpotProfileActions.SET_CITY_POPULAR_ATTRACTION_LOADING:
      return {
        ...state,
        cityPopularAttractionLoading: action.payload,
      }
    case SpotProfileActions.RESET_CITY_POPULAR_ATTRACTION:
      return {
        ...state,
        citiesPopularAttractions: [],
      }
    case SpotProfileActions.SET_CONTINENTS_LOADING:
      return {
        ...state,
        continentsLoading: action.payload,
      }
    case SpotProfileActions.SET_CONTINENTS:
      return {
        ...state,
        continents: action.payload,
      }

    case SpotProfileActions.SPOT_PROFILE_POST_LIKE_DISLIKE: {
      const { data, postId, currentUser } = action.payload
      const { liked } = data
      let _state = state
      let totalList = [...state.countries]
      let objIndex = -1
      totalList.forEach((obj, index) => {
        if (obj?.posts.filter((p) => p?.post_id === postId).length > 0) {
          objIndex = index
        }
      })
      const allPosts = totalList[objIndex]?.posts
      const postIndex = allPosts?.findIndex((obj) => obj.post_id == postId)

      if (objIndex >= 0 && postIndex >= 0 && liked === true) {
        totalList[objIndex].posts[postIndex].likes.push(data)
      } else if (liked === false) {
        const __ = totalList[objIndex].posts[postIndex].likes.filter(
          (item) => item.user_id !== currentUser.user_id,
        )

        totalList[objIndex].posts[postIndex].likes = [...__]
      }
      _state.countries = [...totalList]

      return _state
    }
    case SpotProfileActions.SET_COUNTRIES_REFRESH_LOADING:
      return {
        ...state,
        countriesRefreshing: action.payload,
      }
    case SpotProfileActions.SET_MIN_PRICE:
      return {
        ...state,
        minPrice: action.payload.min,
        link: action.payload.link,
      }
    case SpotProfileActions.SET_BOOKING_DATA:
      return {
        ...state,
        bookingData: action.payload,
      }
    case SpotProfileActions.GET_CITIES_POPULAR_TOP_ATTRACTIONS:
      return {
        ...state,
        loading: true,
      }
    case SpotProfileActions.SET_CITIES_POPULAR_TOP_ATTRACTIONS:
      return {
        ...state,
        citiesPopularTopAttractions: action.payload,
        loading: false,
      }
    case SpotProfileActions.UPDATE_CITIES_POPULAR:
      return {
        ...state,
        loading: true,
      }
    case SpotProfileActions.SET_UPDATE_CITIES_POPULAR:
      return {
        ...state,
        updateCitiesPopular: action.payload,
        loading: false,
      }
    default:
      return state
  }
}
