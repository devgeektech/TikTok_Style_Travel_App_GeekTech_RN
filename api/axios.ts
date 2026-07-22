import { enviornment } from "@helpers/config"
import StorageHelper from "@helpers/StorageHelper"
import NavigationService from "@navigation/NavigationService"
import axios, { AxiosRequestConfig, AxiosResponse } from "axios"

export const axiosInstance = axios.create({
  baseURL: enviornment.SERVER_URL,
})

const ResponseInterceptor = (response: AxiosResponse) => {
  if (response.data.response === "FAIL") {
    throw new Error(response.data.errorMessage)
  } else {
    return response.data
  }
}

const RequestInterceptor = async (config: AxiosRequestConfig) => {
  const userToken = (await StorageHelper.getItem(StorageHelper.StorageKeys.TOKEN)) || ""
  config.headers.Authorization = `Bearer ${userToken}` /// Had to add token by default here
  // config.headers.Authorization = `Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJkYXRhVmFsdWVzIjp7InVzZXJfaWQiOjM3LCJ1c2VybmFtZSI6ImFiYzEwIiwiZW1haWwiOiJhYmMxMEBnbWFpbC5jb20iLCJwYXNzd29yZCI6IiQyYSQxMiRPaTcwLkJIaUUya29HSExYaDk5Lk9lSkRXYUFMYWVndlZTTHVXUTFSOEtGcHNKaUVHMkFKaSIsImJpcnRoZGF0ZSI6IjE5OTAvMTAvMTEiLCJjdXJyZW50X2xvY2F0aW9uIjoiSXNsYW1hYmFkIiwiZ2VuZGVyIjoibWVuIiwidGh1bWJuYWlsIjoiIiwiYWlycG9ydCI6IiIsInVwZGF0ZWRfYXQiOiIyMDIxLTA4LTI0VDA3OjI5OjQ4LjkxOVoiLCJjcmVhdGVkX2F0IjoiMjAyMS0wOC0yNFQwNzoyOTo0OC45MTlaIn0sIl9wcmV2aW91c0RhdGFWYWx1ZXMiOnsidXNlcm5hbWUiOiJhYmMxMCIsImVtYWlsIjoiYWJjMTBAZ21haWwuY29tIiwicGFzc3dvcmQiOiIkMmEkMTIkT2k3MC5CSGlFMmtvR0hMWGg5OS5PZUpEV2FBTGFlZ3ZWU0x1V1ExUjhLRnBzSmlFRzJBSmkiLCJiaXJ0aGRhdGUiOiIxOTkwLzEwLzExIiwiY3VycmVudF9sb2NhdGlvbiI6IklzbGFtYWJhZCIsImdlbmRlciI6Im1lbiIsInRodW1ibmFpbCI6IiIsImFpcnBvcnQiOiIiLCJ1c2VyX2lkIjozNywiY3JlYXRlZF9hdCI6IjIwMjEtMDgtMjRUMDc6Mjk6NDguOTE5WiIsInVwZGF0ZWRfYXQiOiIyMDIxLTA4LTI0VDA3OjI5OjQ4LjkxOVoifSwiX2NoYW5nZWQiOnt9LCJfb3B0aW9ucyI6eyJpc05ld1JlY29yZCI6dHJ1ZSwiX3NjaGVtYSI6bnVsbCwiX3NjaGVtYURlbGltaXRlciI6IiJ9LCJpc05ld1JlY29yZCI6ZmFsc2UsImlhdCI6MTYyOTc5MDE4OX0._vpr3s3e6IGv-bObE_Ho3qjyxYE00dbbiyzr3MURWvs` /// Had to add token by default here
  // config.headers["Accept-Language"] =
  //   (await StorageHelper.getItem(StorageHelper.StorageKeys.LOCALE)) || "en"

  return config
}

const ErrorInterceptor = async (error) => {
  // If token expires user navigate to Login screen or you can do anything in this condition

  const errStatus = error?.response?.status
  if (errStatus === 401 || errStatus === 402) {
    await StorageHelper.removeItem(StorageHelper.StorageKeys.TOKEN)
    NavigationService.navigate("AuthScreen")
  }
  return Promise.reject(error?.response?.data)
}

// Alter defaults after instance has been created
axiosInstance.interceptors.response.use(ResponseInterceptor, ErrorInterceptor)
axiosInstance.interceptors.request.use(RequestInterceptor)
