import { updateAlbum } from "@redux/albums/AlbumsActions"
import { State } from "react-native-gesture-handler"
import { act } from "react-test-renderer"
import { setUserCountries } from "./PassportAction"
import { Actions, PassportActions } from "./PassportActionTypes"

const INITIAL_STATE = {
  passportCountries: [],
  loading: false,
  savingPassportLoader: false,
  savingPassportSucess: false,
  savingPassportFail: false,
  UserCountries: [],
  deleteCountryLoader: false,
  continents: [],
  continentLoader: false,
}

export const PassportReducer = (state = INITIAL_STATE, action: Actions) => {
  switch (action.type) {
    case PassportActions.GET_PASSPORT_COUNTRIES:
      return {
        ...state,
        loading: false,
      }
    case PassportActions.SET_PASSPORT_COUNTRIES:
      return {
        ...state,
        passportCountries: action.payload,
        loading: false,
      }
    case PassportActions.SAVING_PASSPORT_START: {
      return {
        ...state,
        savingPassportLoader: true,
        savingPassportSucess: false,
        savingPassportFail: false,
      }
    }
    case PassportActions.SAVING_PASSPORT_SUCCESS:
      return {
        ...state,
        savingPassportLoader: false,
        savingPassportSucess: true,
        UserCountries: action.payload,
      }
    case PassportActions.SAVING_PASSPORT_FAIL:
      return {
        ...state,
        savingPassportFail: true,
        savingPassportLoader: false,
        savingPassportSucess: false,
      }

    case PassportActions.GET_USER_PASSPORT_COUNTRIES:
      return {
        ...state,
        loading: true,
      }
    case PassportActions.SET_USER_PASSPORT_COUNTRIES:
      return {
        ...state,
        UserCountries: action.payload,
        loading: false,
      }
    case PassportActions.SET_USER_PASSPORT_COUNTRIES_LOADER:
      return {
        ...state,
        loading: false,
      }

    case PassportActions.DELETE_PASSPORT_COUNTRY_ACTION_START: {
      return {
        ...state,
        deleteCountryLoader: true,
      }
    }
    case PassportActions.DELETE_PASSPORT_COUNTRY_ACTION_SUCCESS:
      return {
        ...state,
        UserCountries: [
          {
            ...state,
            passport_countries: state.UserCountries[0]?.passport_countries?.filter((item) => {
              const toMatch = item.passportCountry_id
              return !action.payload.includes(toMatch)
            }),
          },
        ],
        deleteCountryLoader: false,
      }
    case PassportActions.DELETE_PASSPORT_COUNTRY_ACTION_FAIL:
      return {
        ...state,
        deleteCountryLoader: false,
      }
    case PassportActions.GET_CONTINETS:
      return {
        ...state,
        continentLoader: true,
      }

    case PassportActions.SET_CONTINETS:
      return {
        ...state,
        continents: action.payload,
        continentLoader: false,
      }

    case PassportActions.DEFAULT_PASSPORT_STATE:
      return {
        ...state,
        isSave: "None",
        savingPassportSucess: false,
      }
    default:
      return state
  }
}
