const PRIMARY_COLOR = "#49D3BE"
const PRIMARY_LIGHT_COLOR = "#00F3CC"
const PRIMARY_LIGHT2_COLOR = "#49D3BE"

const SECONDARY_COLOR = "#23A691"
const BACKGROUND_COLOR = "#FFF5EE"
const BACKGROUND_COLOR_LIGHT = "#f9f9f9"
const BACKGROUND_COLOR_BRANDING = "#FFF5EE"

const DIVIDER = "#D0D1D3"
const WHITE = "#FFFFFF"
const BLUR_WHITE = "rgba(255, 255, 255, 0.76)"
const BLUR_WHITE_3 = "rgba(255, 255, 255, 0.4)"
const BLACK = "#000000"
const TEXTCOLOR_DARKGREY = "#808080"
const TEXTCOLOR_DARKGREY_2 = "#BCBCBC"
const DISABLED = "#808080"
const TEXTCOLOR_GREEN = "#04C424"
const FACEBOOK = "#3B5998"
const GOOGLE = "#DE5246"
const ERROR = "#FF0000"
const ERROR_CTA = "#E35F5A"
const BORDER = "#ddd"
const DARK_GREEN = "#4b8b3b"
const WARNING = "#FDF1C1"
const DARK_WARNING = "#ffcc00"

const WHITE_GRAY = "#e8e8e8"
const SUCCESS = "#62D19E"
const OVERLAY = "rgba(0, 0, 0, 0.7)"
const OVERLAYHALF = "rgba(0, 0, 0, 0.5)"
const OVERLAYLIGHT = "rgba(0, 0, 0, 0.2)"

const IMAGESHADOW1 = "rgba(0, 0, 0, 0.0)"
const IMAGESHADOW2 = "rgba(0, 0, 0, 0.2)"
const LIGHTIMAGESHADOW = "rgba(235,235,235,0.00)"

const APP_LOGO_CARD_COLOR = "rgba(255, 255, 255, 0.62)"
const SECONDARY_BUTTON = "#252529"
const INPUT_BORDER = "#BABABA"
const INPUT_BOREDR_SECONDARY = "#838383"
const INPUT_ICON_COLOR = "#6B6B6B"
const HORIZONTAL_LINE_COLOR = "#858595"
const CHECKBOX_COLOR = "#355259"
const UN_CHECK_COLOR = "#053B47"
const RADIO_BORDER_COLOR = "#258a4e"
const TRANSPARNET_COLOR = "transparent"
const DOT_BACKGROUND_COLOR = "#56CFA3"
const INPUT_BACKGROUND_COLOR = "rgba(190, 234, 218, 0.68)"
const DISABLE_INPUT_BACKGROUND_COLOR = "rgba(190, 234, 218, 0.3)"
const TEXT_TERMS_COLOR = "#0086e6"
const PLACEHOLDER_INPUT_COLOR = "#212530"

const BOTTOM_TAB_ICON_COLOR = "#333333"
const BORDER_COLOR = "#E5E5E5"
const ICON_COLOR = "#86878B"
const LIGHT_GREY = "#CACACA"

const SUBTITLE_COLOR = "#161722"

const SECONDARY_BUTTON_COLOR = "#D34949"
const BACKGROUND_COLOR_ALBUM = "#F8F8F8"
const INPUT_BORDER_COLOR = "#00F3CD"
const PROFILE_BACKGROUND_ICON_COLOR = "rgba(53, 50, 50, 0.5)"
const PLUS_ICON_SHADOW_COLOR = "rgba(0, 0, 0, 0.25)"

const GREY_COLOR = "#353535"
const GREY_COLOR_2 = "#F2F2F2"
const GREY_COLOR_3 = "#D3CECE"
const GREY_COLOR_4 = "rgba(0, 0, 0, 0.23)"
const GREY_COLOR_5 = "#666"
const GREY_COLOR_6 = "#565656"
const GREY_COLOR_7 = "#787878"
const GREY_COLOR_8 = "#DBDBDB"

const YELLOW_COLOR = "#FFD700"
const LIGHT_BLACK = "rgba(53, 50, 50, 0.83)"
const BLUR_WHITE_2 = "rgba(255, 255, 255, 0.3)"
const BLUR_LIGHT_GREEN_2 = "rgba(177, 255, 243, 0.5)"

const PROFILE_BORDER_COLOR = "#9EF9EA"
const TRASHCAN_ICON = "#DD0000"
const LINK_COLOR = "#12819C"
const BLUE = "#0087FF"
const ORANGE = "orange"
const CHECK_BACKGROUND = "#299555"
const CHECK_ICON_COLOR = "#043943"
const CUSTOM_GREY = "#BCBCBC"
const CUSTOM_PLACEHOLDER = "#BCBCBC"
const UN_FOLLOW_BACKGROUND = "#F1F1F1"

const RED = "#FF0000"
const DELETE_RED = "#DD0000"
const BUTTON_BORDER_COLOR = "#B9B9B9"
const LIGHT_GREEN = "#78C5C0"
const LIGHT_GREEN_2 = "#B1FFF3"
const COUNTRY_BACKGROUND = "#4FF8DD"
const FILTER_TEXT = "#9F9F9F"
const FILTER_SEARCH = "#757575"
const GLOBAL_TYPE = "#ACF9ED"

const calenderBrown = "#686565"
const borderColor = "#C7C7C7"
const headlineSecondText = "#7B7B7B"
const travellerContainer = "#42C9B4"
const onBoardingColor = "rgb(29,121,134)"
const EmeraldColor = "#4BBB7E"

const ActivityColor = "#FF0056"
const GMapColor = "#1A73E8"
const RESTAURANT_COLOR = "#F0B0B2"
const HOTEL_COLOR = "#FDC90B"
const PARTY_COLOR = "#0B0B0B"

export default {
  brand: {
    primary: PRIMARY_COLOR,
    primaryLight: PRIMARY_LIGHT_COLOR,
    primaryLight2: PRIMARY_LIGHT2_COLOR,
    secondary: SECONDARY_COLOR,
  },
  text: {
    label: PRIMARY_COLOR,
    labelDark: BLACK,
    labelWhite: WHITE,
    labelGrey: TEXTCOLOR_DARKGREY,
    labelGrey2: TEXTCOLOR_DARKGREY_2,
    labelGreen: DARK_GREEN,
    labelEmerald: EmeraldColor,

    input: BLACK,

    primaryBody: TEXTCOLOR_DARKGREY,
    secondaryBody: TEXTCOLOR_DARKGREY,

    placeholder: TEXTCOLOR_DARKGREY,

    title: BLACK,
    brandTitle: PRIMARY_COLOR,
    subtitle: TEXTCOLOR_DARKGREY,

    overlayTitle: WHITE,

    primaryButton: WHITE,
    primaryButtonDisabled: WHITE,
    secondaryButtonDisabled: WHITE,
    secondaryButton: SECONDARY_BUTTON,
    termsTextColor: TEXT_TERMS_COLOR,

    activityTextColor: ActivityColor,
    gMapTextColor: GMapColor,
    restaurantTextColor: RESTAURANT_COLOR,
    hotelTextColor: HOTEL_COLOR,
    partyTextColor: PARTY_COLOR,

    error: ERROR,
  },
  ui: {
    background: BACKGROUND_COLOR,
    backgroundLight: BACKGROUND_COLOR_LIGHT,
    backgroundLightBranding: BACKGROUND_COLOR_BRANDING,
    backgroundWhite: WHITE,
    backgroundPrimary: PRIMARY_COLOR,
    backgroundGreen: DARK_GREEN,
    appSecondaryColor: SECONDARY_COLOR,

    listAndCardBg: WHITE,
    cardBorder: BORDER,
    cardShadow: BLACK,

    inputFocus: PRIMARY_COLOR,
    inputDisabled: DISABLED,
    inputBackground: WHITE,

    warning: WARNING,
    darkWarning: DARK_WARNING,

    iconBrand: PRIMARY_COLOR,
    iconDisabled: DISABLED,
    iconWhite: WHITE,

    primaryCta: PRIMARY_COLOR,
    primaryCtaDisabled: DISABLED,

    successCta: SUCCESS,
    errorCta: ERROR_CTA,

    divider: DIVIDER,
    horizontalLine: HORIZONTAL_LINE_COLOR,

    secondaryCta: BLACK,
    secondaryCtaDisabled: DISABLED,

    dotActive: PRIMARY_COLOR,
    dotInactive: DISABLED,

    faqBackground: PRIMARY_LIGHT_COLOR,
    faqAlt: WHITE,

    overlay: OVERLAY,
    overlayMedium: OVERLAYHALF,
    overlayLight: OVERLAYLIGHT,

    imagehadow1: IMAGESHADOW1,
    imagehadow2: IMAGESHADOW2,
    lighimageshadow: LIGHTIMAGESHADOW,

    appLogoCardColor: APP_LOGO_CARD_COLOR,
    primaryButtonColor: PRIMARY_LIGHT2_COLOR,
    inputBorder: INPUT_BORDER,
    inputBorderSecondary: INPUT_BOREDR_SECONDARY,
    inputIcon: INPUT_ICON_COLOR,

    bottomTabIcon: BOTTOM_TAB_ICON_COLOR,
    checkboxColor: CHECKBOX_COLOR,
    transparentColor: TRANSPARNET_COLOR,
    radioColor: RADIO_BORDER_COLOR,
    dotColor: DOT_BACKGROUND_COLOR,
    inputColor: INPUT_BACKGROUND_COLOR,
    disableInputColor: DISABLE_INPUT_BACKGROUND_COLOR,
    placeholderInputColor: PLACEHOLDER_INPUT_COLOR,

    borderColor: BORDER_COLOR,
    iconColor: ICON_COLOR,

    subTitleColor: SUBTITLE_COLOR,

    secondaryButtonColor: SECONDARY_BUTTON_COLOR,

    blurWhite: BLUR_WHITE,
    blurWhite2: BLUR_WHITE_2,
    albumbackgroundColor: BACKGROUND_COLOR_ALBUM,
    inputBorderColor: INPUT_BORDER_COLOR,
    profileBackgroundIconColor: PROFILE_BACKGROUND_ICON_COLOR,
    plusIconShadowColor: PLUS_ICON_SHADOW_COLOR,
    grey: GREY_COLOR,
    grey2: GREY_COLOR_2,
    grey3: GREY_COLOR_3,
    grey4: GREY_COLOR_4,
    grey5: GREY_COLOR_5,
    grey6: GREY_COLOR_6,
    gray7: GREY_COLOR_7,
    gray8: GREY_COLOR_8,

    yellow: YELLOW_COLOR,
    lightBlack: LIGHT_BLACK,
    profileBorderColor: PROFILE_BORDER_COLOR,
    trashIcon: TRASHCAN_ICON,
    linkColor: LINK_COLOR,
    blue: BLUE,
    orange: ORANGE,
    red: RED,
    lightGreen2: LIGHT_GREEN_2,
    blurWhite3: BLUR_WHITE_3,
  },
  navigation: {
    bottomTabBarBackground: WHITE,
    bottomTabBarText: TEXTCOLOR_DARKGREY,
    bottomTabBarSelected: PRIMARY_COLOR,
    topNavigationBarBackground: PRIMARY_COLOR,
    topNavigationBarText: WHITE,
    topTabBarUnderline: WHITE,
  },
  custom: {
    facebook: FACEBOOK,
    google: GOOGLE,
    white: WHITE,
    black: BLACK,
    gray: TEXTCOLOR_DARKGREY,
    unCheckColor: UN_CHECK_COLOR,
    checkColor: CHECK_BACKGROUND,
    checkIcon: CHECK_ICON_COLOR,
    customGrey: CUSTOM_GREY,
    customPlaceholder: CUSTOM_PLACEHOLDER,
    unFollowBackground: UN_FOLLOW_BACKGROUND,
    lightGrey: LIGHT_GREY,
    delete: DELETE_RED,
    iconColor: ICON_COLOR,
    buttonBorderColor: BUTTON_BORDER_COLOR,
    lightGreen: LIGHT_GREEN,
    countryBackground: COUNTRY_BACKGROUND,
    filterText: FILTER_TEXT,
    filterSearch: FILTER_SEARCH,
    globalType: GLOBAL_TYPE,
    calenderBrown: calenderBrown,
    borderColor: borderColor,
    headlineSecondText: headlineSecondText,
    travellerContainer: travellerContainer,
    lightGreebWithBlur: BLUR_LIGHT_GREEN_2,
    onBoardingColor: onBoardingColor,
  },
}
