import { useLanguageHelper } from "@helpers/LanguageHelper"
import * as Yup from "yup"

export const signUpInitialValue = {
  userName: "",
  email: "",
  confirmEmail: "",
  password: "",
  dateOfBirth: "",
  airportReference: "",
  termAndCondition: false,
  thumbnail: "",
  gender: "",
  airport_id: null,
}

export const loginValidationSchema = () => {
  return Yup.object().shape({
    email: Yup.string().email("FORMIK.INVALID_EMAIL").required("FORMIK.EMAIL_REQUIRED").trim(),
    password: Yup.string().required("FORMIK.PASSWORD_REQUIRED").min(6).trim(),
  })
}
const isUpper = (str) => {
  return !/[A-Z]/.test(str)
}
export const signUpValidationSchema = () => {
  return Yup.object().shape({
    userName: Yup.string()
      .matches(/^[a-zA-Z0-9_\.]+$/, "FORMIK.USER_CONTAIN")
      .required("FORMIK.USERNAME_REQUIRED")
      .test("capital letter", (value, { createError, path }) => {
        if (isUpper(value) == false)
          return createError({
            path,
            message: "FORMIK.CAPITAL_LETTERS",
          })
        else return true
      }),
    email: Yup.string().email("FORMIK.INVALID_EMAIL").required("FORMIK.EMAIL_REQUIRED").trim(),
    confirmEmail: Yup.string()
      .email("FORMIK.INVALID_EMAIL")
      .oneOf([Yup.ref("email")], "FORMIK.EMAIL_NOT_MATCH")
      .required("FORMIK.EMAIL_REQUIRED")
      .trim(),
    password: Yup.string().required("FORMIK.PASSWORD_REQUIRED").min(6).trim(),
    dateOfBirth: Yup.string().required("FORMIK.DOB_REQUIRED").trim(),
    airportReference: Yup.string().required("FORMIK.LOCATION_REQUIRED").trim(),
    termAndCondition: Yup.boolean().oneOf([true], "FORMIK.PASSWORD_MUST").required(),
    gender: Yup.string().required("FORMIK.GENDER_REQUIRED").trim(),
  })
}
export const socialSignUpValidationSchema = () => {
  return Yup.object().shape({
    userName: Yup.string()
      .required("FORMIK.USERNAME_REQUIRED")
      .matches(/^[a-z0-9_\.]+$/, "FORMIK.USER_CONTAIN")
      .trim(),
    dateOfBirth: Yup.string().required("FORMIK.DOB_REQUIRED").trim(),
    airportReference: Yup.string().required("FORMIK.LOCATION_REQUIRED").trim(),
    termAndCondition: Yup.boolean().oneOf([true], "FORMIK.PASSWORD_MUST").required(),
    gender: Yup.string().required("FORMIK.GENDER_REQUIRED").trim(),
  })
}

export const changePasswordSchema = () => {
  return Yup.object().shape({
    currentPass: Yup.string()
      .required("FORMIK.ENTER_CURRENT_PASSWORD")
      .min(6, "FORMIK.PASSWORD_MUST")
      .trim(),
    newPass: Yup.string()
      .required("FORMIK.ENTER_NEW_PASSWORD")
      .min(6, "FORMIK.PASSWORD_MUST")
      .trim(),
    newConfirmPass: Yup.string()
      .required("FORMIK.ENTER_NEW_PASSWORD")
      .min(6, "FORMIK.PASSWORD_MUST")
      .trim(),
  })
}
export const changeProfileSchema = () => {
  return Yup.object().shape({
    dateOfBirth: Yup.string().required("Please enter date of birth").trim(),
    referenceAirport: Yup.string()
      .required("Please enter reference airport")
      .max(20, "Reference Airport too long")
      .trim(),
  })
}

export const porfileAlbumData = [
  {
    days: "12",
    country: "NEW YORK",
    videos: "12",
    albumImage: require("../../assets/images/japan.png"),
  },
  {
    days: "13",
    country: "PORTUGAL",
    videos: "10",
    albumImage: require("../../assets/images/country1.png"),
  },
  {
    days: "5",
    videos: "120",
    country: "HAWAII",
    albumImage: require("../../assets/images/country2.png"),
  },
  {
    days: "3",
    videos: "12",
    country: "PARIS",
    albumImage: require("../../assets/images/country3.png"),
  },
  {
    days: "1",
    videos: "222",
    country: "LONDON",
    albumImage: require("../../assets/images/japan.png"),
  },
]
