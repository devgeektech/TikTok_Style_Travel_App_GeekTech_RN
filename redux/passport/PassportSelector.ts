export const PassportSelector = {
  passportCountries: (state) => state.passport.passportCountries,
  loading: (state) => state.passport.loading,
  savingPassportLoader: (state) => state.passport.savingPassportLoader,
  savingPassportSucess: (state) => state.passport.savingPassportSucess,
  savingPassportFail: (state) => state.passport.savingPassportFail,
  data: (state) => state.passport.data,
  UserCountries: (state) => state.passport.UserCountries,
  deleteCountryLoader: (state) => state.passport.deleteCountryLoader,
  continents: (state) => state.passport.continents,
  continentLoader: (state) => state.passport.continentLoader,
  isSave: (state) => state.passport.isSave,
}
