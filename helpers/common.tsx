import VideoPicker from "react-native-image-crop-picker"
import { FFmpegKit, FFprobeKit, ReturnCode } from "ffmpeg-kit-react-native"
import { Linking, Platform } from "react-native"
import moment from "moment"
import { showLocation } from "react-native-map-link"
import axios from "axios"
import { decode } from "base64-arraybuffer"
import fs, { DocumentDirectoryPath } from "react-native-fs"
import { IFileType, params, s3 } from "@helpers/s3_upload"
import { enviornment } from "./config"
import { useLanguageHelper } from "./LanguageHelper"
import ReactNativeBlobUtil from "react-native-blob-util"

export enum MediaType {
  photo = "photo",
  video = "video",
}

export interface ITrimDuration {
  min: number
  max: number
}

export const appLogo = require("@assets/applogo.png")

export const openModal = (ref = null) => ref?.open()

export const closeModal = (ref = null) => ref?.close()

export const openGallery = (mediaType: MediaType, callback = (response: any, err: any) => {}) => {
  VideoPicker.openPicker({
    mediaType: mediaType,
    multiple: true,
    minFiles: 1,
    maxFiles: 3,
    compressVideoPreset: "1920x1080",
    smartAlbums: ["Panoramas", "Videos", "Favorites", "RecentlyAdded", "Bursts"],
    writeTempFile: false,
  })
    .then((videos) => {
      let checkVideo = ""
      if (!isIos()) {
        for (let i = 0; i < videos.length; i++) {
          let videoSize = videos[i].size
          const checkVideoSize = (videoSize / 1048576).toFixed(2)
          if (checkVideoSize > 150) {
            checkVideo = true
            break
          }
        }
      }

      if (checkVideo === true) {
        alert("Please select a video less than 150 MB")
      } else {
        callback(videos, null)
      }
    })
    .catch((err) => {
      console.log("VIDEO PICKER ERROR: ", err)
      callback(null, err)
    })
}

export const generateRandomPassword = () => {
  const length = 6
  const charset = "abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789"
  let retVal = ""
  for (let i = 0, n = charset.length; i < length; ++i) {
    retVal += charset.charAt(Math.floor(Math.random() * n))
  }
  return retVal
}

export const uniqueKey = (length = 5) => {
  let key = ""
  const characters = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789"
  const charactersLength = characters.length
  for (var i = 0; i < length; i++) {
    key += characters.charAt(Math.floor(Math.random() * charactersLength))
  }
  return key
}

export const isFollowing = (currentUserId: number, otherUserFollowList: Array<object>) => {
  return otherUserFollowList?.some((user) => user?.user_id === currentUserId)
}

export const getFilesFromPost = (list: Array<any>): Array<IFileType> => {
  const files: Array<IFileType> = []

  for (let i = 0; i < list?.length; i++) {
    files.push(list[i]?.file)
  }

  return files
}

export const convertDurationToTime = (duration) => {
  let seconds: any = Math.floor((duration / 1000) % 60)
  let minutes: any = Math.floor((duration / (1000 * 60)) % 60)
  let hours: any = Math.floor((duration / (1000 * 60 * 60)) % 24)

  hours = hours < 10 ? "0" + hours : hours
  minutes = minutes < 10 ? "0" + minutes : minutes
  seconds = seconds < 10 ? "0" + seconds : seconds

  return hours + ":" + minutes + ":" + seconds
}

export const muteVideo = async (uri, mutedFilePath, callback) => {
  FFmpegKit.executeAsync(`-i ${uri} -c copy -an ${mutedFilePath}`, callback)
}

export const getVideoInfo = async (path, callback) => {
  FFprobeKit.getMediaInformationAsync(path, callback)
}

export const optimizeVideo = async (uri, path, mutedFilePath, mute, callback) => {
  FFmpegKit.executeAsync(
    `-i ${mute ? mutedFilePath : uri} -vcodec libx264 -crf 30 ${path}`,
    async (session) => {
      const returnCode = await session.getReturnCode()

      if (ReturnCode.isSuccess(returnCode)) {
        callback(false, path)
      } else {
        callback(true, `mute error`)
      }
    },
  )
}

export const cutVideo = async (uri, minDur, maxDur, filePath, callback) => {
  FFmpegKit.executeAsync(`-ss ${minDur} -i ${uri} -to ${maxDur} -c copy ${filePath}`, callback)
}

export const trimVideo = async (
  videoFile,
  duration: ITrimDuration,
  mute: boolean = false,
  callback,
) => {
  const minDur = convertDurationToTime(duration.min)
  const maxDur = convertDurationToTime(duration.max)

  const filePath = DocumentDirectoryPath + `/cut_${uniqueKey(5)}.mp4`
  const mutedFilePath = DocumentDirectoryPath + `/mute_${uniqueKey(5)}.mp4`
  const optFilePath = DocumentDirectoryPath + `/opt_${uniqueKey(5)}.mp4`

  cutVideo(videoFile.uri, minDur, maxDur, filePath, async (session) => {
    const returnCode = await session.getReturnCode()
    if (ReturnCode.isSuccess(returnCode)) {
      if (mute) {
        muteVideo(filePath, mutedFilePath, async (session) => {
          const returnCode = await session.getReturnCode()
          if (ReturnCode.isSuccess(returnCode)) {
            optimizeVideo(filePath, optFilePath, mutedFilePath, mute, callback)
          } else {
            callback(true, `mute error`)
          }
        })
      } else {
        optimizeVideo(filePath, optFilePath, mutedFilePath, mute, callback)
      }
    } else {
      callback(true, `mute error`)
    }
  })

  // `-i ${filePath} -vcodec libx265 -crf 28 fps-fps=30 ${optFilePath}`,
}

export const getAllTrimmedVideo = async (posts, callback) => {
  let index = 0
  let indexPostTrimmed = 0
  let postsTrimmed = []

  for (const post of posts) {
    if (post.trimmed) {
      trimVideo(
        post.file,
        { min: post.start * 1000, max: post.end * 1000 },
        post.mute,
        (error, fileUri) => {
          indexPostTrimmed++

          postsTrimmed.push({ ...post, file: { ...post.file, uri: fileUri } })

          if (indexPostTrimmed == posts.length) {
            callback(postsTrimmed)
          }
        },
      )

      index++
    } else {
      index++
      indexPostTrimmed++
      postsTrimmed.push(post)

      if (indexPostTrimmed == posts.length) {
        callback(postsTrimmed)
      }
    }
  }
}

export const getThumbnailFromVideoAndUpload = async (videoFile, _filePath, callback) => {
  const duration = convertDurationToTime(videoFile?.duration / 2)
  FFmpegKit.executeAsync(`-i ${videoFile?.uri} -ss ${duration} -vframes 1 ${_filePath}`, callback)
}

//generate stream of images
export const generateMultipleImage = async (file, callback = (err, result) => {}) => {
  if (!file)
    return {
      error: true,
      message: "File not found!",
    }

  const filePath = DocumentDirectoryPath + `/${uniqueKey()}`

  const durationInSeconds = file?.duration / 1000
  const totalImages = 5

  FFmpegKit.executeAsync(
    `-i ${file?.uri} -vf fps=${totalImages}/${durationInSeconds} ${filePath}_output%03d.jpg`,
    async (session) => {
      const returnCode = await session.getReturnCode()
      if (ReturnCode.isSuccess(returnCode)) {
        const _files: Array<string> = []
        for (let i = 1; i <= totalImages; i++) {
          if (filePath + `_output00${i}.jpg`) {
            _files.push(filePath + `_output00${i}.jpg`)
          }
        }
        callback(null, _files)
      }
    },
  )
}

export const cancelFFmpegProcess = () => {
  FFmpegKit.cancel()
}

export const isIos = () => {
  return Platform.OS === "ios"
}

export const getDaysHours = (date) => {
  const [value, key] = moment(moment(date).toDate()).fromNow(true).split(" ")
  if (value && key) {
    if (key === "days") {
      return `${value} d`
    } else {
      return `${value} h`
    }
  }

  return ""
}
export const formatDate = (timeStamp) => {
  const { translation } = useLanguageHelper()

  let time = ""
  if (timeStamp) {
    if (moment().diff(timeStamp, "days") == 0) {
      time = moment(timeStamp).format("h:mm a")
    } else {
      time = moment(timeStamp).fromNow()
    }
  }
  return time
    .replace("days ago", translation("NOTIFICATIONS.DAYS"))
    .replace("a month ago", translation("NOTIFICATIONS.MONTH"))
    .replace("months ago", translation("NOTIFICATIONS.MONTHS"))
}

export const followedByMe = (myFollowers, user_id) => {
  return myFollowers.filter((user) => user.user_id === user_id).length > 0
}

export const openMap = async (lat: number = 0, lng: number = 0, label: string = "Beder User") => {
  showLocation({
    latitude: lat,
    longitude: lng,
    googleForceLatLon: true,
    title: label,
    alwaysIncludeGoogle: true,
    app: "google-maps",
  })
}

export const customDebounce = (func, timeout = 300) => {
  let timer: any
  return (...args) => {
    clearTimeout(timer)
    timer = setTimeout(() => {
      func.apply(this, args)
    }, timeout)
  }
}

export const getSuggestedPlaces = async (lat, lng) => {
  const URL = `https://maps.googleapis.com/maps/api/place/nearbysearch/json?location=${lat},${lng}&radius=100&key=AIzaSyBK-GWt_qCbD2jLlUgUJvzY1pVkbirmztM`

  return axios({
    url: URL,
    method: "get",
  })
}

const getDateString = () => {
  let date = new Date()
  let stringDate = date.toString()
  return stringDate.replace(/\s/g, "")
}

export const getStorageFiles = async (posts, currentUserId) => {
  const storageFiles = await Promise.all(
    posts?.map(async (p, i) => {
      try {
        return await new Promise(async (res, rej) => {
          let _fs
          const newParams = { ...params }
          if (isIos()) {
            _fs = await fs.readFile(p?.file?.uri, "base64")
            newParams.Body = decode(_fs)
          } else {
            // let bytesReaded = 0
            // const fileByChunks = []
            // let bytesToRead = 5000000 //Chunks of 5MB
            // let stopReading = false
            // for (var i = 0; i < 1000; i++) {
            //   if (bytesReaded + bytesToRead > p?.file.fileSize) {
            //     bytesToRead = p?.file.fileSize - bytesReaded
            //     stopReading = true
            //   }
            //   const fileChunk = await fs.read(p?.file?.uri, bytesToRead, bytesReaded + i, "base64")
            //   bytesReaded = bytesReaded + bytesToRead
            //   fileByChunks.push(fileChunk)
            //   if (stopReading) {
            //     break
            //   }
            // }
            // _fs = fileByChunks.join("")
            // const fileData = await new Promise(async (_res, _) => {
            //   let data = ""
            //   const ifstream = await ReactNativeBlobUtil.fs.readStream(
            //     // file path
            //     p?.file?.uri,
            //     // encoding, should be one of `base64`, `utf8`, `ascii`
            //     "base64",
            //     // (optional) buffer size, default to 4096 (4095 for BASE64 encoded data)
            //     // when reading file in BASE64 encoding, buffer size must be multiples of 3.
            //     102400,
            //   )
            //   ifstream.open()
            //   ifstream.onData((chunk) => {
            //     // when encoding is `ascii`, chunk will be an array contains numbers
            //     // otherwise it will be a string
            //     data += chunk
            //   })
            //   ifstream.onError((err) => {})
            //   ifstream.onEnd(() => {
            //     return _res("data:video/mp4,base64" + data)
            //   })
            // })

            // _fs = await ReactNativeBlobUtil.fs.readFile(p?.file?.uri, "base64")
            let data = ""
            await new Promise(async (_res, _) => {
              const ifstream = await ReactNativeBlobUtil.fs.readStream(
                // file path
                p?.file?.uri,
                // encoding, should be one of `base64`, `utf8`, `ascii`
                "base64",
                // (optional) buffer size, default to 4096 (4095 for BASE64 encoded data)
                // when reading file in BASE64 encoding, buffer size must be multiples of 3.
                204801,
              )
              ifstream.open()
              ifstream.onData((chunk) => {
                // when encoding is `ascii`, chunk will be an array contains numbers
                // otherwise it will be a string
                data += chunk
              })
              ifstream.onError((err) => {
                console.log("oops", err)
              })
              ifstream.onEnd(() => {
                return _res(data)
              })
            })
            newParams.Body = decode(data)
          }

          const extention = `${p?.file?.mime}`.split("/")[1]
          if (extention?.toLocaleLowerCase() === "quicktime") {
            newParams.Key = `${currentUserId}/albums/video_${uniqueKey()}_${getDateString()}.mov`
          } else {
            newParams.Key = `${currentUserId}/albums/video_${uniqueKey()}_${getDateString()}.${extention}`
          }
          return res(newParams)
        })
      } catch (error) {
        alert(`Error uploading your video ${error}`)
      }
    }),
  )
  return storageFiles
}
export const getAllUploadedVideos = async (storageFiles, callback) => {
  const uploadFiles = await Promise.all(
    storageFiles?.map(async (params, i) => {
      try {
        return await new Promise((res, rej) => {
          s3.upload(params, (err, data) => {
            if (err) {
              return rej(err)
            }
            return res({ ...data })
          })
        })
      } catch (error) {
        alert(`Error uploading your video ${error}`)
      }
    }),
  )
  callback(uploadFiles)
}

export const optimizeVideos = async (posts, uploadedFiles, localPosts, callback) => {
  try {
    const response = await Promise.all(
      posts?.map(async (p, i) => {
        try {
          let uploadedDetail = uploadedFiles.filter(
            (item) => item.Location == p.data.fileStorage_url,
          )[0]
          let localPost = localPosts.filter((item) => item.thumbnail_url == p.data.thumbnail_url)[0]

          return await new Promise((res, rej) => {
            axios({
              method: "post",
              url: enviornment.VIDEO_OPT_URL,
              data: {
                postId: p.post_id,
                sourceBucket: "beder-app",
                sourceKey: uploadedDetail.Key,
                destinationBucket: enviornment.OUTPUT_VIDEO_BUCKET,
                startTimeSeconds: localPost.start,
                endTimeSeconds: localPost.end,
                isMuted: localPost?.mute == true ? 1 : 0,
                filter: localPost.filter,
                songStartTime: localPost.song_start_time,
                songVolume: localPost.song_volume,
                videoVolume: localPost.video_volume,
                songUrl: localPost?.song?.url,
              },
              //headers: { InvocationType: "Event" }, TEMPORAL FIX FOR PHASE 2
            })
              .then((response) => {
                return res(response)
              })
              .catch((e) => {
                return rej(e)
              })
          })
        } catch (error) {
          console.log(`error calling aws api `, error)
        }
      }),
    )
    callback(response)
  } catch (err) {
    console.log("optimizing error ", err)
  }
}

export const getGeneralCategory = () => {
  const { translation } = useLanguageHelper()

  let generalCategory = {
    category_id: 100,
    category_name: translation("GENERAL.SHOWALL"),
    photo_url: "https://beder-app.s3.eu-west-3.amazonaws.com/category_all.jpg",
    discover_photo_url: "https://beder-app.s3.eu-west-3.amazonaws.com/category_all.jpg",
  }
  return generalCategory
}

export const getGooglePlaceType = ({ levelType, level }) => {
  return new Promise((resolve, reject) => {
    if (levelType == "hotel") {
      if (level == "campground" || level == "lodging") {
        resolve(1)
      } else {
        resolve(0)
      }
    } else if (levelType == "nightlife") {
      if (level == "night_club" || level == "bar" || level == "casino") {
        resolve(1)
      } else {
        resolve(0)
      }
    } else if (levelType == "restaurant") {
      if (
        level == "bakery" ||
        level == "cafe" ||
        level == "meal_delivery" ||
        level == "meal_takeaway" ||
        level == "restaurant"
      ) {
        resolve(1)
      } else {
        resolve(0)
      }
    } else if (levelType == "custom activity") {
      if (
        level == "amusement_park" ||
        level == "aquarium" ||
        level == "art_gallery" ||
        level == "bowling_alley" ||
        level == "cemetery" ||
        level == "church" ||
        level == "city_hall" ||
        level == "courthouse" ||
        level == "hindu_temple" ||
        level == "hospital" ||
        level == "library" ||
        level == "light_rail_station" ||
        level == "local_government_office" ||
        level == "mosque" ||
        level == "movie_theater" ||
        level == "moving_company" ||
        level == "museum" ||
        level == "park" ||
        level == "post_office" ||
        level == "school" ||
        level == "spa" ||
        level == "stadium" ||
        level == "subway_station" ||
        level == "synagogue" ||
        level == "tourist_attraction" ||
        level == "train_station" ||
        level == "university" ||
        level == "zoo"
      ) {
        resolve(1)
      } else {
        resolve(0)
      }
    } else if (levelType == "shop") {
      if (
        level == "beauty_salon" ||
        level == "bicycle_store" ||
        level == "book_store" ||
        level == "clothing_store" ||
        level == "convenience_store" ||
        level == "department_store" ||
        level == "electronics_store" ||
        level == "florist" ||
        level == "hair_care" ||
        level == "hardware_store" ||
        level == "home_goods_store" ||
        level == "jewelry_store" ||
        level == "laundry" ||
        level == "movie_rental" ||
        level == "pet_store" ||
        level == "pharmacy" ||
        level == "shoe_store" ||
        level == "shopping_mall" ||
        level == "store" ||
        level == "supermarket" ||
        level == "travel_agency"
      ) {
        resolve(1)
      } else {
        resolve(0)
      }
    } else if (levelType == "other") {
      if (
        level == "accounting" ||
        level == "airport" ||
        level == "atm" ||
        level == "bank" ||
        level == "bus_station" ||
        level == "car_dealer" ||
        level == "car_rental" ||
        level == "car_repair" ||
        level == "car_wash" ||
        level == "dentist" ||
        level == "doctor" ||
        level == "drugstore" ||
        level == "electrician" ||
        level == "embassy" ||
        level == "fire_station" ||
        level == "funeral_home" ||
        level == "furniture_store" ||
        level == "gas_station" ||
        level == "gym" ||
        level == "insurance_agency" ||
        level == "lawyer" ||
        level == "liquor_store" ||
        level == "locksmith" ||
        level == "painter" ||
        level == "parking" ||
        level == "physiotherapist" ||
        level == "plumber" ||
        level == "police" ||
        level == "primary_school" ||
        level == "real_estate_agency" ||
        level == "roofing_contractor" ||
        level == "rv_park" ||
        level == "secondary_school" ||
        level == "storage" ||
        level == "taxi_stand" ||
        level == "transit_station" ||
        level == "veterinary_care"
      ) {
        resolve(1)
      } else {
        resolve(0)
      }
    }
  })
}
