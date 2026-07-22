import { useSelector } from "react-redux"
import { Platform } from "react-native"
import { IMAGES, DEFAULT_IMAGES } from "./constant"
import moment from "moment"
import { useLanguageHelper } from "./LanguageHelper"
import { UserSelector } from "@redux/user/UserSelector"
import { ComputeOptimizer } from "aws-sdk"
import { Adjust, AdjustEvent } from "react-native-adjust"

var monthsName = [
  "Jan",
  "Feb",
  "Mar",
  "Apr",
  "May",
  "Jun",
  "Jul",
  "Aug",
  "Sep",
  "Oct",
  "Nov",
  "Dec",
]

interface ILanguage {
  key: string
  title: string
}

export const languages: ILanguage[] = [
  {
    key: "en",
    title: "English",
  },
  {
    key: "es",
    title: "Español",
  },
]

let videoTimeTracker
let timeTracked = 0

export function isIos() {
  return Platform.OS === "ios"
}
export function generateRange(step, max) {
  let arr = []
  for (let i = 1; i <= max; i += step) {
    arr.push(i)
  }

  return arr
}

export const getUnSelectedCategory = (categoryName: string) => {
  switch (categoryName) {
    case "Nightlife":
      return IMAGES.UN_SELECTED_CATEGORIES.NightLife
    case "Adventure & Sports":
      return IMAGES.UN_SELECTED_CATEGORIES.AdventureSports
    case "Food":
      return IMAGES.UN_SELECTED_CATEGORIES.Food
    case "Nature":
      return IMAGES.UN_SELECTED_CATEGORIES.Nature
    case "Attractions":
      return IMAGES.UN_SELECTED_CATEGORIES.Attractions
    case "Culture & Art":
      return IMAGES.UN_SELECTED_CATEGORIES.CultureArt
    case "Nightlife":
      return IMAGES.UN_SELECTED_CATEGORIES.NightLife
    case "Beach":
      return IMAGES.UN_SELECTED_CATEGORIES.Beach
    case "Accomodation":
      return IMAGES.UN_SELECTED_CATEGORIES.Accomodation
    case "custom_activity":
      return IMAGES.UN_SELECTED_CATEGORIES.CustomActivity
    case "hotel":
      return IMAGES.UN_SELECTED_CATEGORIES.Accomodation
    case "restaurant":
      return IMAGES.UN_SELECTED_CATEGORIES.Food
    case "nightlife":
      return IMAGES.UN_SELECTED_CATEGORIES.NightLife
    default:
      return IMAGES.UN_SELECTED_CATEGORIES.NightLife
  }
}
export const getSelectedCategory = (categoryName: string) => {
  if (typeof categoryName === "string")
    switch (categoryName) {
      case "Nightlife":
        return IMAGES.SELECTED_CATEGORIES.NightLife
      case "Adventure & Sports":
        return IMAGES.SELECTED_CATEGORIES.AdventureSports
      case "Food":
        return IMAGES.SELECTED_CATEGORIES.Food
      case "Nature":
        return IMAGES.SELECTED_CATEGORIES.Nature
      case "Attractions":
        return IMAGES.SELECTED_CATEGORIES.Attractions
      case "Culture & Art":
        return IMAGES.SELECTED_CATEGORIES.CultureArt
      case "Nightlife":
        return IMAGES.SELECTED_CATEGORIES.NightLife
      case "Beach":
        return IMAGES.SELECTED_CATEGORIES.Beach
      case "Accomodation":
        return IMAGES.SELECTED_CATEGORIES.Accomodation
      case "custom_activity":
        return IMAGES.SELECTED_CATEGORIES.CustomActivity
      case "hotel":
        return IMAGES.SELECTED_CATEGORIES.Accomodation
      case "restaurant":
        return IMAGES.SELECTED_CATEGORIES.Food
      case "nightlife":
        return IMAGES.SELECTED_CATEGORIES.NightLife
      default:
        return IMAGES.SELECTED_CATEGORIES.NightLife
    }
}

export const getDiscoverImage = (item) => {
  let defaultUrl = DEFAULT_IMAGES.reel_default_image
  let images = []

  let nullURL1 = false
  let nullURL2 = false
  let nullURL3 = false
  if (item?.discover_image_1 && item?.discover_image_1 !== "" && item?.discover_image_1 !== null) {
    nullURL1 = item?.discover_image_1.includes("/./")
  }
  if (item?.discover_image_2 && item?.discover_image_2 !== "" && item?.discover_image_2 !== null) {
    nullURL2 = item?.discover_image_2.includes("/./")
  }
  if (item?.discover_image_3 && item?.discover_image_3 !== "" && item?.discover_image_3 !== null) {
    nullURL3 = item?.discover_image_3.includes("/./")
  }

  if (
    item?.discover_image_1 &&
    item?.discover_image_1 !== "" &&
    item?.discover_image_1 !== null &&
    !nullURL1
  )
    images.push(item?.discover_image_1)
  if (
    item?.discover_image_2 &&
    item?.discover_image_2 !== "" &&
    item?.discover_image_2 !== null &&
    !nullURL2
  )
    images.push(item?.discover_image_2)
  if (
    item?.discover_image_3 &&
    item?.discover_image_3 !== "" &&
    item?.discover_image_3 !== null &&
    !nullURL3
  )
    images.push(item?.discover_image_3)
  let filteredImages = images.filter((item) => item !== "")
  let selected =
    filteredImages.length > 0
      ? filteredImages[Math.floor(Math.random() * filteredImages.length)]
      : defaultUrl
  return selected == "" ? defaultUrl : selected
}
export const getSpotImage = (item) => {
  let defaultUrl = DEFAULT_IMAGES.spot_default_image
  if (item?.spot_image && item?.spot_image !== "") {
    return item.spot_image
  } else {
    return defaultUrl
  }
}
export const getSpotScreenName = (item) => {
  if (item.is_region == true) {
    return "RegionsScreen"
  } else if (item.is_city == true) {
    return "CitiesScreen"
  } else if (item.is_province == true) {
    return "ProvinceScreen"
  } else if (item.is_spot == true) {
    return "SpotScreen"
  } else if (item.is_country == true) {
    return "SpotProfileScreen"
  } else {
    return "noOne"
  }
}
export const getWishlistSpotImage = (item) => {
  const DEFAULT_IMAGE = DEFAULT_IMAGES.spot_default_image
  if (item.type == "city") {
    return item?.city?.spot_image || DEFAULT_IMAGE
  } else if (item.type == "region") {
    return item?.region?.spot_image || DEFAULT_IMAGE
  } else if (item.type == "country") {
    return item?.country?.spot_image || DEFAULT_IMAGE
  }
  return DEFAULT_IMAGE
}
export const getWishlistItemName = (item, language) => {
  if (item.type == "city") {
    return language == "es" ? item?.city?.spanish_name : item?.city?.english_name
  } else if (item.type == "region") {
    return language == "es" ? item?.region?.spanish_name : item?.region?.english_name
  } else if (item.type == "country") {
    return language == "es" ? item?.country?.spanish_name : item?.country?.english_name
  } else if (item?.country) {
    return language == "es" ? item?.country?.spanish_name : item?.country?.english_name
  } else if (item?.region) {
    return language == "es" ? item?.region?.spanish_name : item?.region?.english_name
  } else if (item?.city) {
    return language == "es" ? item?.city?.spanish_name : item?.city?.english_name
  } else if (item?.province) {
    return language == "es" ? item?.province?.spanish_name : item?.province?.english_name
  }
  return ""
}

export const formatDataForColumnList = (data, numColumns) => {
  const numberOfFullRows = Math.floor(data.length / numColumns)

  let numberOfElementsLastRow = data.length - numberOfFullRows * numColumns
  while (numberOfElementsLastRow !== numColumns && numberOfElementsLastRow !== 0) {
    data.push({ key: `blank-${numberOfElementsLastRow}`, empty: true })
    numberOfElementsLastRow++
  }

  return data
}

export const getReferenceAirportForPlace = (item) => {
  if (item.is_city == true) {
    return (
      item?.city?.region?.reference_airport ||
      item?.city?.province?.reference_airport ||
      item?.city?.country?.reference_airport ||
      ""
    )
  } else if (item.is_province == true) {
    return (
      item?.province?.region?.reference_airport || item?.province?.country?.reference_airport || ""
    )
  } else if (item.is_region == true) {
    return item?.region?.country.reference_airport || ""
  }
}
export const getLeftTitleForPlace = (item, language) => {
  if (item.is_city == true) {
    return language == "es"
      ? item?.city?.province?.spanish_name ||
          item?.city?.region?.spanish_name ||
          item?.city?.country?.spanish_name ||
          ""
      : item?.city?.province?.english_name ||
          item?.city?.region?.english_name ||
          item?.city?.country?.english_name ||
          ""
  } else if (item.is_province == true) {
    return language == "es"
      ? item?.city?.region?.spanish_name || item?.city?.country?.spanish_name || ""
      : item?.city?.region?.english_name || item?.city?.country?.english_name || ""
  } else if (item.is_region == true) {
    return language == "es"
      ? item?.city?.country?.spanish_name || ""
      : item?.city?.country?.english_name || ""
  } else {
    return "test"
  }
}

export const getSpotScreenNameForWishList = (item) => {
  if (item?.region && item?.region?.region_id) {
    return "RegionsScreen"
  } else if (item?.city?.city_id) {
    return "CitiesScreen"
  } else if (item?.province?.province_id) {
    return "ProvinceScreen"
  } else if (item?.country?.country_id) {
    return "SpotProfileScreen"
  } else {
    return "noOne"
  }
}

export const getLeftTitleForWishlist = (item, language) => {
  if (item.type == "city") {
    // return item?.city?.province?.english_name || item?.city?.region?.english_name || ""
    return language ? item?.city?.province?.spanish_name : item?.city?.province?.english_name
  } else if (item.type == "region") {
    return language ? item?.city?.country?.spanish_name : item?.city?.country?.english_name
  } else {
    return "test"
  }
}

export const getReferenceAirportForWishlist = (item) => {
  if (item.type == "city") {
    return item?.city?.region?.reference_airport || item?.city?.country?.reference_airport || ""
  } else if (item.type == "region") {
    return item?.region?.country?.reference_airport || ""
  }
}

export const categoryIncluded = (list, selectedCategories, name) => {
  if (selectedCategories.length == 0) {
    return list && list?.filter((item) => item.category.category_name == name).length > 0
  } else {
    if (selectedCategories.filter((item) => item == name).length > 0) {
      return list && list?.filter((item) => item.category.category_name == name).length > 0
    } else {
      return false
    }
  }
}
export const setCurrency = (item) => {
  switch (item) {
    case "USD":
      return "\u0024"
    case "AMD":
      return "\u00A3"
    case "INR":
      return "\u20B9"
    case "EUR":
      return "\u20AC"
    case "RIAL":
      return "\uFDFC"
    case "LARI":
      return "\u20BE"
    case "YEN":
      return "\u00A5"
    default:
      return "\u20AC"
  }
}

export const time_convert = (num) => {
  var hours = Math.floor(num / 60)
  var minutes = num % 60
  return `${hours}h ${minutes}m`
}

// export const getPriorityCategoryNameAlt = (list, selectedCategories) => {
//   if (categoryIncluded(list, selectedCategories, "Attractions")) {
//     return translateCategoryName({ category_name: "Attractions" })
//   } else if (categoryIncluded(list, selectedCategories, "Adventure & Sports")) {
//     return translateCategoryName({ category_name: "Adventure & Sports" })
//   } else if (categoryIncluded(list, selectedCategories, "Culture & Art")) {
//     return translateCategoryName({ category_name: "Culture & Art" })
//   } else if (categoryIncluded(list, selectedCategories, "Food")) {
//     return translateCategoryName({ category_name: "Food" })
//   } else if (categoryIncluded(list, selectedCategories, "Nightlife")) {
//     return translateCategoryName({ category_name: "Nightlife" })
//   } else if (categoryIncluded(list, selectedCategories, "Accomodation")) {
//     return translateCategoryName({ category_name: "Accomodation" })
//   } else if (categoryIncluded(list, selectedCategories, "Beach")) {
//     return translateCategoryName({ category_name: "Beach" })
//   } else if (categoryIncluded(list, selectedCategories, "Nature")) {
//     return translateCategoryName({ category_name: "Nature" })
//   } else {
//     return ""
//   }
// }

export const getPriorityCategoryName = (list, selectedCategories) => {
  if (categoryIncluded(list, selectedCategories, "Attractions")) {
    return "Attractions"
  } else if (categoryIncluded(list, selectedCategories, "Adventure & Sports")) {
    return "Adventure & Sports"
  } else if (categoryIncluded(list, selectedCategories, "Culture & Art")) {
    return "Culture & Art"
  } else if (categoryIncluded(list, selectedCategories, "Food")) {
    return "Food"
  } else if (categoryIncluded(list, selectedCategories, "Nightlife")) {
    return "Nightlife"
  } else if (categoryIncluded(list, selectedCategories, "Accomodation")) {
    return "Accomodation"
  } else if (categoryIncluded(list, selectedCategories, "Beach")) {
    return "Beach"
  } else if (categoryIncluded(list, selectedCategories, "Nature")) {
    return "Nature"
  } else {
    return ""
  }
}

export const translateCategoryName = (item) => {
  const { translation } = useLanguageHelper()

  switch (item.category_name) {
    case "Adventure & Sports":
      return translation("CATEGORY.ADVENTURE")
    case "Culture & Art":
      return translation("CATEGORY.CULTURE")
    case "Food":
      return translation("CATEGORY.FOOD")
    case "Attractions":
      return translation("CATEGORY.ATTRACTIONS")
    case "Nightlife":
      return translation("CATEGORY.NIGHTLIFE")
    case "Accomodation":
      return translation("CATEGORY.ACCOMODATION")
    case "Beach":
      return translation("CATEGORY.BEACH")
    case "Nature":
      return translation("CATEGORY.NATURE")
  }
}

export const translateMusicName = (name) => {
  const { translation } = useLanguageHelper()

  switch (name) {
    case "YOUR MOOD":
      return translation("MUSIC.YOUR_MOOD")
    case "PARTY":
      return translation("MUSIC.PARTY")
    case "GROOVY":
      return translation("MUSIC.GROOVY")
    case "ROMANTIC":
      return translation("MUSIC.ROMANTIC")
    case "ENERGY":
      return translation("MUSIC.ENERGY")
    case "EPIC":
      return translation("MUSIC.EPIC")
    case "EASYGOING":
      return translation("MUSIC.EASYGOING")
    case "THAT PLACE":
      return translation("MUSIC.THAT_PLACE")
    case "MYSTIC":
      return translation("MUSIC.MYSTIC")
    case "BEACH":
      return translation("MUSIC.BEACH")
    case "AMERICAN":
      return translation("MUSIC.AMERICAN")
    case "CARIBBEAN":
      return translation("MUSIC.CARIBBEAN")
    case "ASIAN":
      return translation("MUSIC.ASIAN")
    case "URBAN":
      return translation("MUSIC.URBAN")
    case "NATURE":
      return translation("MUSIC.NATURE")
    case "HAPPY":
      return translation("MUSIC.HAPPY")
    case "RELAX":
      return translation("MUSIC.RELAX")
    case "LATINO":
      return translation("MUSIC.LATINO")
  }
}

export const translateContinentName = (name) => {
  const { translation } = useLanguageHelper()

  console.log(name)
  switch (name) {
    case "Europe":
      return translation("PASSPORT.EUROPE")
    case "Middle East":
      return translation("PASSPORT.MIDDLE_EAST")
    case "North America":
      return translation("PASSPORT.NORTH_AMERICA")
    case "Center-South America":
      return translation("PASSPORT.CENTER_AMERICA")
    case "Oceania":
      return translation("PASSPORT.OCEANIA")
    case "Africa":
      return translation("PASSPORT.AFRICA")
    case "Asia":
      return "Asia"
  }
}

export const getRealDataForThreeColumns = (data) => {
  return data.filter((item) => item?.empty !== true)
}

export const getNextMonths = () => {
  // [
  //   "January",
  //   "February",
  //   "March",
  //   "April",
  //   "May",
  //   "June",
  //   "July",
  //   "August",
  //   "September",
  //   "October",
  //   "November",
  //   "December",
  // ]

  var res = []
  var now = new Date()
  var month = now.getMonth()
  var year = now.getFullYear()
  for (var i = 0; i < 12; ++i) {
    res.push({
      monthName: monthsName[month],
      year: year,
    })
    if (++month === 12) {
      month = 0
      ++year
    }
  }

  return res
}
export const getMonthName = (monthNumber) => {
  return monthsName[monthNumber]
}

export const removeDuplicates = (arr, key, key2?: string) => {
  let result = arr.reduce((unique, o) => {
    if (key2 !== null && key2 !== undefined) {
      if (!unique.some((obj) => obj[key] === o[key] && obj[key2] === o[key2])) {
        unique.push(o)
      }
      return unique
    } else {
      if (!unique.some((obj) => obj[key] === o[key])) {
        unique.push(o)
      }
      return unique
    }
  }, [])
  return result
}

export const getMinimumDate = (startDate) => {
  if (startDate !== "" && startDate !== null && startDate !== undefined) {
    return moment(startDate, "DD/MM/YYYY").add(1, "days").toDate()
  } else {
    return moment().add(1, "days").toDate()
  }
}
const getCoef = () => {
  var latitudeDelta = 0.004757
  var longitudeDelta = 0.006866

  return latitudeDelta / longitudeDelta
}
const calcLongitudeDelta = (zoom) => {
  var power = Math.log2(360) - zoom
  return Math.pow(2, power)
}

const getDeltas = (zoomString) => {
  const withoutZString = zoomString?.slice(0, -1)
  const zoomNumber = Number(withoutZString)
  const longDelta = calcLongitudeDelta(zoomNumber)
  const latDelta = longDelta * getCoef()
  return {
    latitudeDelta: latDelta,
    longitudeDelta: longDelta,
    zoomNumber: zoomNumber,
  }
}
export const getMapZoomLevel = (spotProfile) => {
  if (spotProfile?.is_country == true) {
    const zoomString = spotProfile?.country_zoom
    return getDeltas(zoomString)
  }
  if (spotProfile?.is_region == true || spotProfile?.is_province == true) {
    const zoomString = spotProfile?.country?.region_zoom
    return getDeltas(zoomString)
  }
  if (spotProfile?.is_city == true) {
    const zoomString = spotProfile?.country?.locality_zoom
    return getDeltas(zoomString)
  }
  return 8
}

export const startVideoTimeTracker = () => {
  videoTimeTracker = setInterval(() => {
    timeTracked += 1
  }, 1000)
}

export const stopVideoTimeTracker = () => {
  if (videoTimeTracker) {
    const H = Math.floor(timeTracked / 3600)
    const M = Math.floor((timeTracked - H * 3600) / 60)
    const S = Math.floor(timeTracked - H * 3600 - M * 60)
    let hours = "",
      minutes = "",
      seconds = ""
    if (H < 10) hours = "0" + H
    if (M < 10) minutes = "0" + M
    if (S < 10) seconds = "0" + S
    clearInterval(videoTimeTracker)
    return `${hours} : ${minutes} : ${seconds}`
  }
}

export const runAdjustEvent = (eventID: string) => {
  const event = new AdjustEvent(eventID)
  Adjust.trackEvent(event)
}

export const updateLanguage = (key: string) => {
  const [lang] = languages?.filter((language) => language?.key === key)

  return lang
}
