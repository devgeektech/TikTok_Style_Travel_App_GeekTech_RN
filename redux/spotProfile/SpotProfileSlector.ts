export const spotProfileSelector = {
  spotProfileLoading: (state) => state.spotProfile.loading,
  countries: (state) => state.spotProfile.countries,
  regions: (state) => state.spotProfile.regions,
  cities: (state) => state.spotProfile.cities,
  countriesPopularDestinationsList: (state) => state.spotProfile.countriesPopularDestinations,
  citiesPopularAttractionsList: (state) => state.spotProfile.citiesPopularAttractions,
  regionsPopularDestinationsList: (state) => state.spotProfile.regionsPopularDestinations,
  provincePopularDestinationsList: (state) => state.spotProfile.provincePopularDestinations,
  countryCountryRegionsList: (state) => state.spotProfile.countryCountryRegions,
  regionCountryRegionsList: (state) => state.spotProfile.regionsCountryRegions,
  provinceCountryRegionsList: (state) => state.spotProfile.provincesCountryRegions,
  countryRegionsLoading: (state) => state.spotProfile.countryRegionsLoading,
  travellersLoading: (state) => state.spotProfile.travellersLoading,
  countryTopTravellers: (state) => state.spotProfile.countryTopTravellers,
  regionTopTravellers: (state) => state.spotProfile.regionTopTravellers,
  provinceTopTravellers: (state) => state.spotProfile.provinceTopTravellers,
  cityTopTravellers: (state) => state.spotProfile.cityTopTravellers,
  wishlistCountriesPopularDestinationsList: (state) =>
    state.spotProfile.wishlistCountriesPopularDestinations,
  wishlistCountryCountryRegionsList: (state) => state.spotProfile.wishlistCountryCountryRegions,
  wishlistCountryTopTravellers: (state) => state.spotProfile.wishlistCountryTopTravellers,

  wishlistRegionPopularDestinationsList: (state) =>
    state.spotProfile.wishlistRegionsPopularDestinations,
  wishlistRegionCountryRegionsList: (state) => state.spotProfile.wishlistRegionsCountryRegions,
  wishlistRegionTopTravellers: (state) => state.spotProfile.wishlistRegionTopTravellers,

  wishlistProvincePopularDestinationsList: (state) =>
    state.spotProfile.wishlistProvincePopularDestinations,
  wishlistProvinceCountryRegionsList: (state) => state.spotProfile.wishlistProvincesCountryRegions,
  wishlistProvinceTopTravellers: (state) => state.spotProfile.wishlistProvinceTopTravellers,
  wishlistCityTopTravellers: (state) => state.spotProfile.wishlistCityTopTravellers,
  wishlistCitiesPopularAttractionsList: (state) =>
    state.spotProfile.wishlistCitiesPopularAttractions,

  profileCountriesPopularDestinationsList: (state) =>
    state.spotProfile.profileCountriesPopularDestinations,
  profileCountryCountryRegionsList: (state) => state.spotProfile.profileCountryCountryRegions,
  profileCountryTopTravellers: (state) => state.spotProfile.profileCountryTopTravellers,

  profileRegionPopularDestinationsList: (state) =>
    state.spotProfile.profileRegionsPopularDestinations,
  profileRegionCountryRegionsList: (state) => state.spotProfile.profileRegionsCountryRegions,
  profileRegionTopTravellers: (state) => state.spotProfile.profileRegionTopTravellers,

  profileProvincePopularDestinationsList: (state) =>
    state.spotProfile.profileProvincePopularDestinations,
  profileProvinceCountryRegionsList: (state) => state.spotProfile.profileProvincesCountryRegions,
  profileProvinceTopTravellers: (state) => state.spotProfile.profileProvinceTopTravellers,
  profileCityTopTravellers: (state) => state.spotProfile.profileCityTopTravellers,
  profileCitiesPopularAttractionsList: (state) => state.spotProfile.profileCitiesPopularAttractions,
  cityPopularAttractionLoading: (state) => state.spotProfile.cityPopularAttractionLoading,
  continentsLoading: (state) => state.spotProfile.continentsLoading,
  continentsList: (state) => state.spotProfile.continents,
  countriesRefreshing: (state) => state.spotProfile.countriesRefreshing,
  minPrice: (state) => state.spotProfile.minPrice,
  link: (state) => state.spotProfile.link,
  bookingData: (state) => state.spotProfile.bookingData,
  placeSpotProfile: (state) => state.spotProfile.placeSpotProfile,
  citiesPopularTopAttractions: (state) => state.spotProfile.citiesPopularTopAttractions,
  updateCitiesPopular: (state) => state.spotProfile.updateCitiesPopular,
}
