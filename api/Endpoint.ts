//Auth
export const AUTH = {
  AUTH_LOGIN: "/auth/login",
  REGISTER_USER: "/auth/register",
  SOCIAL_LOGIN: "/auth/social-login",
  LOGOUT: "/auth/logout",
  FORGET_PASSWORD: "/auth/forget-password",
}

//User
export const USER = {
  DELETE_USER: "/user/delete-account",
  UPDATE_PASSWORD: "/user/update-password",
  UPDATE_PROFILE: "/user/update-account",
  USER_ALBUM: "/post/albums/all",
  LIKE_DISLIKE: "/post/like-dislike",
  GET_PROFILE: "/user/profile",
  UPLOAD_PROFILE_IMAGE: "user/upload-profile-image",
  SEARCH_PROFILE_BY_USER_NAME: "user/searchProfileByUserName",
  UPDATE_USER_BIO: "/user/set-bio",
  FOLLOW_USER: "/user/follow-user",
  UN_FOLLOW_USER: "/user/unfollow-user",
  UPDATE_BIO_AND_TITLES: "/user/set-bio-albums-titles",
  SEARCH_DESTIATION_TRAVELLERS: `/user/find-dest-trave`,
  GET_COMMUNITY_USER_REEL: `/user/get-community-user-reel`,
  GET_MY_LIKES: `/user/getMyLikes`,
  GET_GO_LINK: `/user/getGoLink`,
}

export const categories = {
  GET_ALL: "/category/all",
  GET_MUSIC_CATEGORIES: "/category/getMusicCategories",
  GET_SONGS: "/category/getCategorySongs",
}
export const reports = {
  CREATE_REPORT: "/reports/create-report",
}

//Posts
export const posts = {
  CREATE_POST: "/post/create",
  UPDATE_POST: "/post/update-album",
  DELETE_POST: "/post/delete",
  GET_POST_LIKERS: "/post/getLikers",
  GET_TRENDING_NOW_CONTENT: "/post/getTrendingNowContent",
  GET_SPOT_PROFILE_VIDEOS: "/post/getSpotProfileVideos",
  GET_VIDEO_BY_POST_ID: "/post/getVideobyPostId",
  DELETE_ALBUM: "/post/delete-album",
  GET_ACTIVITY_ATTRACTION: "/activity/attractions",
}
export const TRIPS = {
  CREATE_TRIP: "/trip/create-trip",
  GET_TRIPS: "/trip/get-trips",
  GET_TRIP: "/trip/get-trip",
  UPDATE_TRIP: "/trip/update-trip",
  GET_DESTINATIONS: "/trip/getSearchedSpots",
  DELETE_TRIP: "/trip/delete",
}

//Notifications
export const notifications = {
  GET_ALL: "/notif/all",
  OPEN_NOTIFICATION: "/notif/update",
  SAVE_FCM_TOKEN: "/notif/saveFcmToken",
  UPDATE_NOTIFICATIONS_SETTINGS: "/notif/updateNotificationsSettings",
  OPEN_ALL_NOTIFICATIONS: "/notif/set-all-notif-open",
}

export const communities = {
  GET_MY_COMMUNITY: "/community/getMyCommunity",
}

export const COMPLAINTS = {
  CREATE_COMPLAINT: "/complaints/create-complaint",
}

export const SPOT_PROFILE = {
  GET_COUNTRIES: "/spotProfile/getCountries",
  GET_COUNTRY_REGIONS: "/spotProfile/getCountryRegions",
  GET_REGION_CITIES: "/spotProfile/getRegionCities",
  GET_COUNTRY_POPULAR_DESTINATIONS: "/spotProfile/getCountryPopularDestinations",
  GET_REGION_POPULAR_DESTINATIONS: "/spotProfile/getRegionPopularDestinations",
  GET_PROVINCE_POPULAR_DESTINATIONS: "/spotProfile/getProvincePopularDestinations",
  GET_CITY_POPULAR_ATTRACTIONS: "/spotProfile/getCityPopularDestinations",
  GET_COUNTRY_COUNTRY_REGIONS: "/spotProfile/getCountryCountryRegions",
  GET_REGION_COUNTRY_REGIONS: "/spotProfile/getRegionCountryRegions",
  GET_PROVINCE_COUNTRY_REGIONS: "/spotProfile/getProvinceCountryRegions",
  GET_PLACE_SPOT_PROFILES: "/spotProfile/getPlaceSpotProfiles",
  GET_COUNTRY_TOP_TRAVELLERS: "/spotProfile/getCountryTopTravellers",
  GET_REGION_TOP_TRAVELLERS: "/spotProfile/getRegionTopTravellers",
  GET_PROVINCE_TOP_TRAVELLERS: "/spotProfile/getProvinceTopTravellers",
  GET_CITY_TOP_TRAVELLERS: "/spotProfile/getCityTopTravellers",
  GET_SPOT_PROFILE_CATEGORY_REEL: "/spotProfile/getSpotProfileCategoryReel",
  GET_CONTINENTS: "/spotProfile/getContinents",
  GET_MIN_PRICE: "/spotProfile/getMinPrice",
  GET_BOOKING_URL: "/spotProfile/getBookingUrl",
  GET_CITY_POPULAR_TOP_ATTRACTIONS: "/activity/top-attractions",
  UPDATE_CITY_POPULAR: "/activity/update-activities",
  GET_ACTIVITIES: "/activity/activities",
}

export const WISHLIST = {
  ADD_REMOVE_WISHLIST: "/wishlists/create-remove-wishlist",
  GET_MY_WISHLIST: "/wishlists/get-my-wishlists",
  GET_WISHLIST: "/wishlists/get-wishlist",
  GET_WISHLIST_ALBUMS: "/wishlists/get-wishlist-albums",
  DELETE_WISHLIST: "/wishlists/delete",
  GET_ZOOM_LEVEL: "/wishlists/get-map-zoom-level",
}

export const PASSPORT = {
  GET_ALL_COUNTRIES: "/passport/all",
  ADD_PASSPORT_COUNTRIES: "/passport/addCountries",
  GET_USER_PASSPORT_COUNTRIES: "/passport/passportCountries",
  DELETE_PASSPORT_COUNTRY: "passport/deletePassportCountry",
  GET_CONTINENTS: "passport/continent",
}

export const AIRPORTS = {
  GET_AIRPORTS: "/airports/get-airports",
}
export const LOCKS = {
  GET_NEAR_BY_LOCK: "/locks/get-near-by-lock",
}

export const VERSION = {
  GET_VERSION: "/version/get-version",
}
