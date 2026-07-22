export const CONSTANTS = {
  ENV_VAR: {
    GOOGLE_ANDROID_CLIENT_ID:
      "7292431061-bag69b9t297ue4nt8fvvf7390b9dk715.apps.googleusercontent.com",
    GOOGLE_WEB_CLIENT_ID: "7292431061-bag69b9t297ue4nt8fvvf7390b9dk715.apps.googleusercontent.com",
    GOOGLE_PLACES_API: "AIzaSyBK-GWt_qCbD2jLlUgUJvzY1pVkbirmztM",
  },
}

export enum animationType {
  none = "none",
  fade = "fade",
  slide = "slide",
}

export enum NOTIFICATION_TYPE {
  LIKED = "LIKED",
  FOLLOW = "FOLLOW",
  NEW_TRIP = "NEW_TRIP",
}

export enum LanguagesTypes {
  ES = "es",
  EN = "en",
}
export const IMAGES = {
  UN_SELECTED_CATEGORIES: {
    Nightlife: require(`@assets/categories/Nightlife.png`),
    AdventureSports: require(`@assets/categories/Adventure&Sports.png`),
    Food: require(`@assets/categories/Food.png`),
    Nature: require(`@assets/categories/Nature.png`),
    Attractions: require(`@assets/categories/Attractions.png`),
    CultureArt: require(`@assets/categories/Culture&Art.png`),
    NightLife: require(`@assets/categories/Nightlife.png`),
    Beach: require(`@assets/categories/Beach.png`),
    Accomodation: require(`@assets/categories/Accomodation.png`),
    CustomActivity: require("@assets/unActivity.png"),
  },
  SELECTED_CATEGORIES: {
    Nightlife: require(`@assets/categories/NightlifeSelected.png`),
    AdventureSports: require(`@assets/categories/Adventure&SportsSelected.png`),
    Food: require(`@assets/categories/FoodSelected.png`),
    Nature: require(`@assets/categories/NatureSelected.png`),
    Attractions: require(`@assets/categories/AttractionsSelected.png`),
    CultureArt: require(`@assets/categories/Culture&ArtSelected.png`),
    NightLife: require(`@assets/categories/NightlifeSelected.png`),
    Beach: require(`@assets/categories/BeachSelected.png`),
    Accomodation: require(`@assets/categories/AccomodationSelected.png`),
    CustomActivity: require(`@assets/categories/CustomActivity_icon.png`),
  },
}

export const PDF = {
  fullTerms: "https://beder-app.s3.eu-west-3.amazonaws.com/PDFS/fullterms.pdf",
  privacyPolicy: "https://beder-app.s3.eu-west-3.amazonaws.com/PDFS/privacypolicy.pdf",
  termsAndServices: "https://beder-app.s3.eu-west-3.amazonaws.com/PDFS/termsservices.pdf",
}

export const DEFAULT_IMAGES = {
  attraction_default_image:
    "https://beder-app.s3.eu-west-3.amazonaws.com/default_images/attraction_default.png",
  reel_default_image:
    "https://beder-app.s3.eu-west-3.amazonaws.com/default_images/reel_default.jpg",
  spot_default_image:
    "https://beder-app.s3.eu-west-3.amazonaws.com/default_images/spot_default.jpg",
}

export const TRAVEL_LIMIT = [
  { id: 0, title: "Weekend" },
  { id: 1, title: "Week" },
  { id: 2, title: "Longer" },
]
export const VIDEO_FILTERS = [
  { id: 0, name: "None", filterName: "" },
  { id: 1, name: "Mono", filterName: "CIPhotoEffectMono" },
  { id: 2, name: "Noir", filterName: "CIPhotoEffectNoir" },
  { id: 3, name: "Process", filterName: "CIPhotoEffectProcess" },
  { id: 4, name: "Tonal", filterName: "CIPhotoEffectTonal" },
  { id: 5, name: "Transfer", filterName: "CIPhotoEffectTransfer" },
  { id: 6, name: "Sepia", filterName: "CISepiaTone" },
]
export const FILTER_IMAGES = {
  None: require("@assets/images/filters/None.jpg"),
  Mono: require("@assets/images/filters/Mono.jpg"),
  Noir: require("@assets/images/filters/Noir.jpg"),
  Process: require("@assets/images/filters/Process.jpg"),
  Tonal: require("@assets/images/filters/Tonal.jpg"),
  Transfer: require("@assets/images/filters/Transfer.jpg"),
  Sepia: require("@assets/images/filters/Sepia.jpg"),
}

export const TRENDING_DES_IMAGE = {
  playIcon: require("@assets/images/play-button-trending.png"),
  moreInfo: require("@assets/images/info-home-icon.png"),
  mapIcon: require("@assets/images/map-home-icon.png"),
  playTextEN: require("@assets/images/play_text_en.png"),
  moreTextEN: require("@assets/images/more_text_en.png"),
  mapTextEN: require("@assets/images/mapa_text_en.png"),
  moreTextES: require("@assets/images/more_text_es.png"),
  mapTextES: require("@assets/images/mapa_text_es.png"),
}
export const getAndroidFilterImage = (name) => {
  switch (name) {
    case "None":
      return FILTER_IMAGES.None
    case "Mono":
      return FILTER_IMAGES.Mono
    case "Noir":
      return FILTER_IMAGES.Noir
    case "Process":
      return FILTER_IMAGES.Process
    case "Tonal":
      return FILTER_IMAGES.Tonal
    case "Transfer":
      return FILTER_IMAGES.Transfer
    case "Sepia":
      return FILTER_IMAGES.Sepia
  }
}
