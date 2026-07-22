import { UserActionTypes, Actions } from "./UserActionTypes"

const INITIAL_STATE: UserState = {
  followers: [],
  followings: [],
  loading: false,
  profileLoaded: false,
  problemReported: false,
  language: "es",
  personalDataUpdated: false,
  profileData: {
    likes_notifications_enabled: false,
    followers_notifications_enabled: false,
    trips_notifications_enabled: false,
  },
  searchItUser: {
    loading: false,
    data: {},
    followers: [],
    followings: [],
    albums: [],
    places: [],
    destinations: [],
    travellers: [],
    reel: [],
    UserCountries: [],
  },
  likesList: [],
  goLink: ''
}

export const UserReducer = (state = INITIAL_STATE, actions: Actions) => {
  switch (actions.type) {
    case UserActionTypes.DELETE_ACCOUNT_SUCCESS:
      return {
        ...state,
        loading: false,
      }

    case UserActionTypes.DELETE_ACCOUNT_PROGRESS:
      return {
        ...state,
        loading: true,
      }

    case UserActionTypes.DELETE_ACCOUNT_FAILED:
      return {
        ...state,
        loading: false,
      }

    case UserActionTypes.CHANNGE_PASSWORD_PROGRESS:
      return {
        ...state,
        loading: true,
      }

    case UserActionTypes.CHANNGE_PASSWORD_SUCCESS:
      return {
        ...state,
        loading: false,
      }

    case UserActionTypes.CHANNGE_PASSWORD_FAILED:
      return {
        ...state,
        loading: false,
      }
    case UserActionTypes.CHANGE_PROFILE_PROGRESS:
      return {
        ...state,
        loading: true,
      }
    case UserActionTypes.SET_USER_PROFILE_SUCCESS:
      return {
        ...state,
        changeProfile: {
          profileProgress: false,
          profileSuccess: actions.payload,
          profileFailed: false,
        },
      }
    case UserActionTypes.CHANGE_PROFILE_SUCCESS:
      return {
        ...state,
        loading: false,
        personalDataUpdated: true,
        profileData: {
          ...state.profileData,
          birthdate: actions.payload.birthdate,
          airport: actions.payload.airport,
        },
      }

    case UserActionTypes.CHANGE_PROFILE_FAILED:
      return {
        ...state,
        loading: false,
      }
    case UserActionTypes.UPLOAD_PROFILE_IMAGE_PROGRESS:
      return {
        ...state,
        loading: true,
      }
    case UserActionTypes.UPLOAD_PROFILE_IMAGE_SUCCESS:
      return {
        ...state,
        loading: false,
      }
    case UserActionTypes.UPLOAD_PROFILE_IMAGE_FAILED:
      return {
        ...state,
        loading: false,
      }
    case UserActionTypes.START_UPLOAD_PROFILE_IMAGE:
      return {
        ...state,
        loading: true,
      }
    case UserActionTypes.SET_PROFILE_IMAGE_PROGRESS:
      return {
        ...state,
        loading: true,
      }

    case UserActionTypes.GET_PROFILE_PROGRESS:
      return {
        ...state,
        loading: true,
      }
    case UserActionTypes.GET_PROFILE_SUCCESS: {
      const _state = { ...state }
      _state.loading = false
      _state.profileLoaded = true
      _state.followers = actions.payload.data.followers.users
      _state.followings = actions.payload.data.followings.users
      let profileData = actions.payload.data
      delete profileData.albums
      delete profileData.followers
      delete profileData.followings
      _state.profileData = profileData

      return _state
    }
    case UserActionTypes.GET_PROFILE_FAILED:
      return {
        ...state,
        loading: false,
      }

    case UserActionTypes.UPDATE_BIO_TITLE_START: {
      const _state = { ...state }

      _state.loading = true
      return _state
    }
    case UserActionTypes.UPDATE_BIO_TITLE_SUCCESS: {
      const _state = { ...state }

      _state.loading = false
      return _state
    }
    case UserActionTypes.UPDATE_BIO_TITLE_FAILED: {
      const _state = { ...state }

      _state.loading = false
      return _state
    }
    case UserActionTypes.SET_UPDATE_BIO_TITLE_SUCCESS: {
      const _state = { ...state }

      _state.loading = actions.payload
      return _state
    }

    case UserActionTypes.REPORT_PROBLEM_START: {
      const _state = { ...state }
      _state.loading = true
      return _state
    }
    case UserActionTypes.REPORT_PROBLEM_SUCCESS: {
      const _state = { ...state }
      _state.loading = false
      _state.problemReported = true
      return _state
    }
    case UserActionTypes.REPORT_PROBLEM_FAILED: {
      const _state = { ...state }
      _state.loading = false
      return _state
    }
    case UserActionTypes.REPORT_PROBLEM_END: {
      const _state = { ...state }
      _state.loading = false
      return _state
    }
    case UserActionTypes.SET_NOTIFICATIONS_SETTINGS: {
      const _state = { ...state }
      _state.profileData.likes_notifications_enabled = actions.payload.likes_notifications_enabled
      _state.profileData.trips_notifications_enabled = actions.payload.trips_notifications_enabled
      _state.profileData.followers_notifications_enabled =
        actions.payload.followers_notifications_enabled
      return _state
    }
    case UserActionTypes.SET_SEARCH_USER_LOADING: {
      const _state = { ...state }
      _state.searchItUser.loading = actions.payload
      return _state
    }
    case UserActionTypes.SET_SEARCH_USER_DATA: {
      const _state = { ...state }
      let response = actions.payload
      let profileData = response.profileData
      delete profileData.albums
      delete profileData.places
      _state.searchItUser.data = profileData
      _state.searchItUser.followers = response.followers
      _state.searchItUser.followings = response.followings
      _state.searchItUser.albums = response.albums
      _state.searchItUser.places = response.places
      _state.searchItUser.UserCountries = response.UserCountries
      return _state
    }
    case UserActionTypes.SEARCH_USER: {
      const _state = { ...state }
      _state.searchItUser.loading = true
      return _state
    }
    case UserActionTypes.SET_MY_FOLLOWINGS: {
      const _state = { ...state }
      _state.followings = actions.payload
      return _state
    }
    case UserActionTypes.SET_MY_FOLLOWERS: {
      const _state = { ...state }
      _state.followers = actions.payload
      return _state
    }

    case UserActionTypes.SET_SEARCH_USER_FOLLOWERS: {
      const _state = { ...state }
      _state.searchItUser.followers = actions.payload
      return _state
    }
    case UserActionTypes.SET_SEARCH_USER_FOLLOWINGS: {
      const _state = { ...state }
      _state.searchItUser.followings = actions.payload
      return _state
    }
    case UserActionTypes.SET_LOADING: {
      const _state = { ...state }
      _state.loading = actions.payload
      return _state
    }
    case UserActionTypes.SET_PROBLEM_REPORTED: {
      return {
        ...state,
        problemReported: actions.payload,
      }
    }
    case UserActionTypes.SET_PERSONAL_DATA_UPDATED: {
      return {
        ...state,
        personalDataUpdated: actions.payload,
      }
    }
    case UserActionTypes.SET_PROFILE_IMAGE: {
      return {
        ...state,
        profileData: {
          ...state.profileData,
          thumbnail: actions.payload,
        },
      }
    }
    case UserActionTypes.SET_BIO: {
      return {
        ...state,
        profileData: {
          ...state.profileData,
          bio: actions.payload,
        },
      }
    }

    case UserActionTypes.SET_SEARCH_DESTINATION_TRAVELLERS: {
      const _state = { ...state }

      _state.searchItUser.destinations = actions.payload.destinations
      _state.searchItUser.travellers = actions.payload.travellers
      _state.searchItUser.loading = false
      return _state
    }

    case UserActionTypes.RESET_SEARCH_DESTINATION_TRAVELLERS: {
      const _state = { ...state }
      _state.searchItUser.destinations = []
      _state.searchItUser.travellers = []
      _state.searchItUser.loading = false

      return _state
    }

    case UserActionTypes.UPDATE_REAL_NAME: {
      return {
        ...state,
        profileData: {
          ...state.profileData,
          real_name: actions.payload,
        },
      }
    }
    case UserActionTypes.SET_COMMUNITY_USER_REEL: {
      const _state = { ...state }
      _state.searchItUser.reel = actions.payload
      return _state
    }
    case UserActionTypes.SET_MY_LIKES: {
      const _state = { ...state }
      _state.likesList = actions.payload
      return _state
    }

    case UserActionTypes.CHANGE_LANGUAGE: {
      const _state = { ...state }
      _state.language = actions.payload
      return _state
    }
    case UserActionTypes.SET_GO_LINK: {
      const _state = { ...state }
      _state.goLink = actions.payload
      return _state
    }
    default:
      return state
  }
}
