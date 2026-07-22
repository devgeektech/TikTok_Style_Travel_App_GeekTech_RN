import {
  Body15,
  Body13,
  AppIcon,
  FullScreenModal,
  Input,
  List,
  AppButton,
  Loader,
  CustomStatusBar,
} from "@components"
import {
  getThumbnailFromVideoAndUpload,
  MediaType,
  openGallery,
  uniqueKey,
  uploadThumbnailFromUI,
} from "@helpers/common"
import { CONSTANTS } from "@helpers/constant"
import { IFileType, uploadVideo } from "@helpers/s3_upload"
import { categoryProgress } from "@redux/categories/CategoryActions"
import { AddContentStyle } from "@styles/AddContentStyle"
import Theme from "@styles/Theme"
import React, { useEffect, useRef, useState, useCallback } from "react"
import {
  View,
  TouchableOpacity,
  LogBox,
  Platform,
  FlatList,
  ToastAndroid,
  AppState,
} from "react-native"
LogBox.ignoreLogs([
  "VirtualizedLists should never be nested", // TODO: Remove when fixed
])
import { GooglePlacesAutocomplete } from "react-native-google-places-autocomplete"
import { KeyboardAwareScrollView } from "react-native-keyboard-aware-scroll-view"
import { useDispatch, useSelector } from "react-redux"
import { IPostData } from "@redux/posts/IPostTypes"
import { SafeAreaProvider } from "react-native-safe-area-context"
import AddContentCategoryItem from "./Components/AddContentCategoryItem"
import { useKeyboardStatus } from "@hooks/useKeyboardStatus"
import { Label17Bold, Label19Bold, Label19 } from "@components/Text"
import {
  addPostNewAlbum,
  changeDayNewAlbum,
  changeGoogleInputNewAlbum,
  changeTitleNewAlbum,
  editAlbumStart,
  newAlbumStart,
  toggleCategoryNewAlbum,
  uploadAlbumStart,
  uploadThumbnail,
  getRecommendedLocations,
  changeCommentNewAlbum,
} from "@redux/albums/AlbumsActions"
import { KeyboardAwareView } from "react-native-keyboard-aware-view"
import { categoriesSelectors } from "@redux/categories/CategorySelectors"
import { albumSelectors } from "@redux/albums/AlbumsSelectors"
import AddContentVideoItem from "./Components/AddContentVideoItem"
import { UserSelector } from "@redux/user/UserSelector"
import RecommendedLocations from "./Components/RecommendedLocations"
import { useLanguageHelper } from "@helpers/LanguageHelper"
import { isIos, translateCategoryName } from "@helpers/UtilsHelper"
import StorageHelper from "@helpers/StorageHelper"
import { launchImageLibrary } from "react-native-image-picker"
import fs from "react-native-fs"
import { useAmplitude } from "@hooks/useAmplitude"
import DescriptionInput from "../EditVideoScreen/Components/DescriptionInput"

navigator.geolocation = require("@react-native-community/geolocation")

function CreateContentScreen(props) {
  const [disabled, setDisabled] = useState(true)
  const [selectedVideoIndex, setSelectedVideoIndex] = useState<number>(-1)
  const [selectedPost, setSelectedPost] = useState<IPostData>()
  const [uploadingVideos, setUploadingVideos] = useState(false)
  const [enable, setIsEnable] = useState(false)

  const categoryList = useSelector(categoriesSelectors.categoryList)
  const currentUser = useSelector(UserSelector.currentUser)
  const { translation } = useLanguageHelper()

  const categoryLoading = useSelector(categoriesSelectors.categoryLoading)
  const newAlbum = useSelector(albumSelectors.newAlbum)
  const language = useSelector(UserSelector.userLanguage)
  const [ampInstance] = useAmplitude()

  const { post } = useSelector((state: any) => state)

  const { createPost = {}, updatePost = {} } = post || {}
  const { progress: postProgress, success: postSuccess } = createPost || {}
  const { progress: uPostProgress, success: uPostSuccess } = updatePost || {}
  const isOpen = useKeyboardStatus()
  const listRef = useRef<FlatList>(null)
  const viewRef = React.useRef((viewableItems) => {
    // Use viewable items in state or as intended
  })
  const viewConfigRef = React.useRef({ viewAreaCoveragePercentThreshold: 95 })
  const dispatch = useDispatch()

  const { navigation = {}, route = {} } = props || {}
  const { albumUpdate = false, albumId = 0 } = route.params || {}

  useEffect(() => {
    setDisabled(true)
    dispatch(categoryProgress())
  }, [])
  useEffect(() => {
    checkValidation()
  }, [newAlbum, isOpen, post, dispatch])

  useEffect(() => {
    if (uploadingVideos) {
      AppState.addEventListener("change", updateAppState)
    }

    return function cleanUp() {
      AppState.removeEventListener("change", updateAppState)
    }
  }, [uploadingVideos])

  useEffect(() => {
    if (newAlbum?.posts?.length) {
      setSelectedVideoIndex(0)
    }

    //NOT BIG FAN OF THIS BUT WE NEED IT BECAUSE WE NEED TO STORE THE RESULT OF CALLBACK AND DISPTACH AND ACTION
    let index = 0
    for (const post of newAlbum?.posts) {
      //dispatch needed because callback inside saga
      dispatch(uploadThumbnail({ post, index, dispatch }))
      dispatch(getRecommendedLocations({ post, index, dispatch }))
      index++
    }
  }, [])

  const updateAppState = (state) => {
    if (state === "background") {
      ampInstance.logEvent("POST_INCOMPLETED", {
        user_id: currentUser.user_id,
        username: currentUser.username,
        event_trigger_from: "Add content screen",
        data: {
          uploadingVideos,
          album: newAlbum,
        },
      })
    }
  }

  const onPressPlus = async () => {
    if (uploadingVideos == true) {
      return
    }
    if (isIos()) {
      return openGallery(MediaType.video, async (response, err) => {
        if (err) return
        const totalLength = newAlbum?.posts.length + response.length
        if (totalLength <= 3) {
          let fileIndex = -1
          if (response?.length) {
            const _posts: Array<IPostData> = []
            const oldNewAlbum = { ...newAlbum }
            let i = 0
            for (const asset of response) {
              const file: IFileType = {
                uri: asset.path || "",
                mime: asset.mime || "",
                duration: asset?.duration || 0,
                fileSize: asset.size || 0,
                key: asset.path || "",
                sourceURL: asset.sourceURL || "",
              }

              //find if the file is already exists or not
              const [existingFile] = oldNewAlbum?.posts?.filter((p) => p?.file === file)

              if (!existingFile) {
                fileIndex = oldNewAlbum?.posts?.findIndex((p) => p?.file === file)
                const __post: IPostData = {
                  description: "",
                  categories: [],
                  location: "",
                  file: file,
                  start: 0,
                  end: asset?.duration / 1000 > 60 ? 60 : asset?.duration / 1000,
                  mute: false,
                  trimmed: asset?.duration / 1000 > 60 ? true : false, // if more than 60 seconds means we need to trim it by default
                  recommendedLocations: [],
                  filter: "",
                }
                _posts.push(__post)
                const index = oldNewAlbum?.posts?.length + i
                dispatch(uploadThumbnail({ post: __post, index, dispatch }))
                dispatch(getRecommendedLocations({ post: __post, index, dispatch }))
                i++
              }
            }

            //merge post arrays
            const updatedPosts = [...oldNewAlbum?.posts, ..._posts]

            if (fileIndex !== -1) {
              const removeDuplicats = updatedPosts.filter((p, pos) => fileIndex !== pos)
              return dispatch(addPostNewAlbum(removeDuplicats))
            }

            return dispatch(addPostNewAlbum(updatedPosts))
          }
        } else {
          alert(translation("ADDCONTENT.LESSTHANFIVE"))
        }
      })
    } else {
      const options = {
        title: "Video Picker",
        mediaType: "video",
        selectionLimit: 3,
      }

      const result = await launchImageLibrary(options)
      const totalLength = newAlbum?.posts.length + result.assets.length

      if (totalLength <= 3) {
        let fileIndex = -1
        if (result.assets?.length) {
          const _posts: Array<IPostData> = []
          const oldNewAlbum = { ...newAlbum }
          let i = 0
          for (const asset of result.assets) {
            const extension = `${asset?.type}`.split("/")[1]

            const destPath = `${fs.TemporaryDirectoryPath}/${uniqueKey()}.${extension}"`
            await fs.copyFile(asset.uri, destPath)

            const destPathFormatted = `${destPath}`

            const file: IFileType = {
              uri: destPathFormatted || "",
              mime: asset.type || "",
              duration: asset?.duration * 1000 || 0,
              fileSize: asset.fileSize || 0,
              key: asset.uri || "",
              sourceURL: destPathFormatted || "",
            }

            const [existingFile] = oldNewAlbum?.posts?.filter((p) => p?.file === file)

            if (!existingFile) {
              fileIndex = oldNewAlbum?.posts?.findIndex((p) => p?.file === file)
              const __post: IPostData = {
                description: "",
                categories: [],
                location: "",
                file: file,
                start: 0,
                end: asset?.duration > 60 ? 60 : asset?.duration,
                mute: false,
                trimmed: asset?.duration > 60 ? true : false, // if more than 60 seconds means we need to trim it by default
                recommendedLocations: [],
                filter: "",
              }

              console.log(__post)
              _posts.push(__post)
              const index = oldNewAlbum?.posts?.length + i
              dispatch(uploadThumbnail({ post: __post, index, dispatch }))
              dispatch(getRecommendedLocations({ post: __post, index, dispatch }))
              i++
            }
          }

          //merge post arrays
          const updatedPosts = [...oldNewAlbum?.posts, ..._posts]

          if (fileIndex !== -1) {
            const removeDuplicats = updatedPosts.filter((p, pos) => fileIndex !== pos)
            return dispatch(addPostNewAlbum(removeDuplicats))
          }

          return dispatch(addPostNewAlbum(updatedPosts))
        }
      } else {
        alert(translation("ADDCONTENT.LESSTHANFIVE"))
      }
    }
  }

  const onGoBack = () => {
    navigation.goBack()
  }

  const onSubmit = async () => {
    setUploadingVideos(true)
    dispatch(uploadAlbumStart({ dispatch }))

    ampInstance.logEvent("POST_COMPLETED", {
      user_id: currentUser.user_id,
      username: currentUser.username,
      event_trigger_from: "Add content screen",
      data: {
        uploadingVideos,
        album: newAlbum,
      },
    })
  }

  const onUpdate = () => {
    if (!newAlbum?.posts?.length) return
    setUploadingVideos(true)
    dispatch(editAlbumStart({ albumId, dispatch }))
  }

  const checkValidation = () => {
    let posts = newAlbum?.posts || []
    let isActive = false

    let filteredPosts = posts.filter(
      (p) =>
        p?.categories?.length > 0 && p?.name !== "" && p?.name !== undefined && p?.name !== null,
    )
    isActive = posts.length == filteredPosts.length

    if (newAlbum?.title !== "" && newAlbum?.title !== undefined && isActive) {
      setIsEnable(true)
    } else {
      setIsEnable(false)
    }
  }

  const onSelect = (index: number, post: IPostData) => {
    setSelectedVideoIndex(index)
    setSelectedPost(post)
    listRef?.current?.scrollToIndex({
      animated: true,
      index: index,
      viewPosition: 0.5,
    })
  }

  const onRemove = (file: IFileType) => {
    const [post] = newAlbum?.posts?.filter((post) => post?.file === file)

    if (!post) return

    const newPostData = newAlbum?.posts?.filter((p) => p?.file !== post?.file)

    if (newPostData?.length <= 0) {
      dispatch(newAlbumStart())
      return onGoBack()
    }

    dispatch(addPostNewAlbum(newPostData))
  }

  const onEditPress = (post: IPostData) => {
    props?.navigation?.navigate("EditVideoScreen", {
      post,
    })
  }

  const getInputValue = () => {
    if (selectedVideoIndex == -1) {
      return ""
    } else {
      let value = newAlbum?.posts?.[selectedVideoIndex]?.name
      return value
    }
  }
  const getLocationsData = (newAlbum, selectedVideoIndex) => {
    if (newAlbum.hasOwnProperty("posts") == false || selectedVideoIndex == -1) {
      return []
    } else {
      return newAlbum?.posts[selectedVideoIndex]?.recommendedLocations || []
    }
  }

  return (
    <SafeAreaProvider style={{ backgroundColor: Theme.custom.white }}>
      <CustomStatusBar backgroundColor={Theme.custom.black} />
      <KeyboardAwareView animated={true}>
        <KeyboardAwareScrollView
          keyboardShouldPersistTaps="handled"
          showsVerticalScrollIndicator={false}
          enableOnAndroid={true}
          extraHeight={Platform.OS === "android" ? 160 : 0}
          extraScrollHeight={Platform.OS === "android" ? 160 : 0}
        >
          <View style={{ backgroundColor: Theme.custom.black, paddingVertical: 7 }}>
            <TouchableOpacity
              activeOpacity={0.9}
              style={AddContentStyle.backBtn}
              onPress={onGoBack}
            >
              <AppIcon icon={{ name: "fa/angle-left", color: Theme.brand.primary, size: 30 }} />
            </TouchableOpacity>

            <View style={AddContentStyle.inputContainer}>
              <View style={AddContentStyle.titleMainContainer}>
                <View style={AddContentStyle.headerContainer}>
                  <Label17Bold style={AddContentStyle.titleText}>
                    {translation("ADDCONTENT.ALBUM_NAME")}
                  </Label17Bold>
                  <Body13 style={AddContentStyle.helpText}>
                    {translation("ADDCONTENT.ALL_FIELDS")}
                  </Body13>
                </View>
                <Input
                  placeholder={translation("ADDCONTENT.TYPE_TITLE")}
                  containerStyle={
                    albumUpdate
                      ? AddContentStyle.titleInputDisableContainer
                      : AddContentStyle.titleInputContainer
                  }
                  style={AddContentStyle.titleInput}
                  value={newAlbum?.title}
                  onChangeText={(text) => {
                    if (text.length === 1 && text === " ") {
                    } else {
                      dispatch(changeTitleNewAlbum(text))
                    }
                  }}
                  maxLength={20}
                  editable={!albumUpdate}
                  placeholderTextColor={Theme.ui.grey6}
                />
              </View>
              <View style={AddContentStyle.daysMainContainer}>
                <Label17Bold style={AddContentStyle.TripText}>
                  {translation("ADDCONTENT.TRIP_DURATION")}
                </Label17Bold>
                <Input
                  placeholder={translation("ADDCONTENT.DAYS")}
                  containerStyle={
                    albumUpdate
                      ? AddContentStyle.daysInputDisableContainer
                      : AddContentStyle.daysInputContainer
                  }
                  style={AddContentStyle.daysInput}
                  value={newAlbum?.days}
                  onChangeText={(text) => {
                    dispatch(changeDayNewAlbum(text))
                  }}
                  maxLength={30}
                  keyboardType="numeric"
                  returnKeyType="done"
                  editable={!albumUpdate}
                  placeholderTextColor={Theme.ui.grey6}
                />
              </View>
            </View>

            <List
              keyboardShouldPersistTaps="handled"
              data={newAlbum?.posts}
              ref={listRef}
              horizontal={true}
              snapToAlignment={"center"}
              keyExtractor={(item, index) => index.toString()}
              showsHorizontalScrollIndicator={false}
              renderItem={({ item, index }) => (
                <AddContentVideoItem
                  index={index}
                  item={item}
                  editVideo={onEditPress}
                  onPress={onSelect}
                  onRemove={onRemove}
                  selectedIndex={selectedVideoIndex}
                />
              )}
              onViewableItemsChanged={viewRef.current}
              viewabilityConfig={viewConfigRef.current}
              ListFooterComponent={() =>
                newAlbum?.posts?.length < 3 ? (
                  <TouchableOpacity
                    activeOpacity={0.8}
                    style={AddContentStyle.plusBtn}
                    onPress={onPressPlus}
                  >
                    <AppIcon icon={{ name: "ad/plus", color: Theme.brand.primary, size: 60 }} />
                    <Body15 style={AddContentStyle.plusBtnText}>
                      {translation("ADDCONTENT.ADD_VIDEO")}
                    </Body15>
                  </TouchableOpacity>
                ) : (
                  <View></View>
                )
              }
            />
          </View>
          <View style={AddContentStyle.categoryContainer}>
            {categoryLoading ? (
              <Loader />
            ) : (
              <>
                <View style={{ zIndex: !enable ? 0 : 7 }}>
                  {/* Comments view */}
                  <View style={AddContentStyle.commentContainer}>
                    <Label19Bold style={AddContentStyle.locationText}>
                      {translation("ADDCONTENT.COMMENT")}
                    </Label19Bold>

                    <DescriptionInput post={newAlbum?.posts[selectedVideoIndex]} />
                  </View>

                  <View style={AddContentStyle.locationContainer}>
                    <Label19Bold style={AddContentStyle.locationText}>
                      {translation("ADDCONTENT.EXACT_LOCATION")}
                      <Label19 style={AddContentStyle.exampleText}>
                        {`  ${translation("EIFFEL.TOWER")} `}
                      </Label19>
                    </Label19Bold>

                    <RecommendedLocations
                      data={getLocationsData(newAlbum, selectedVideoIndex)}
                      onPress={(item) => {
                        const location = item.geometry?.location
                        dispatch(
                          changeGoogleInputNewAlbum({
                            selectedVideoIndex,
                            name: item.name,
                            google_place_id: item.place_id,
                            latitude: location.lat,
                            longitude: location.lng,
                          }),
                        )
                      }}
                    />
                  </View>

                  <GooglePlacesAutocomplete
                    placeholder={translation("ADDCONTENT.SEARCH")}
                    minLength={2}
                    disableScroll={true}
                    listViewDisplayed={false}
                    fetchDetails={true}
                    keyboardShouldPersistTaps="handled"
                    renderDescription={(row) => row.description}
                    onPress={(data, details = null) => {
                      if (details?.geometry?.location) {
                        const location = details?.geometry?.location
                        dispatch(
                          changeGoogleInputNewAlbum({
                            selectedVideoIndex,
                            name: data.description,
                            google_place_id: data.place_id,
                            latitude: location.lat,
                            longitude: location.lng,
                            level: data?.types[0],
                          }),
                        )
                      }
                    }}
                    textInputProps={{
                      value: selectedVideoIndex == -1 ? "" : getInputValue(),

                      onChangeText: (text) => {
                        if (text.length === 1 && text === " ") {
                        } else {
                          dispatch(
                            changeGoogleInputNewAlbum({
                              selectedVideoIndex,
                              name: text,
                            }),
                          )
                        }
                      },
                      placeholderTextColor: Theme.ui.grey6,
                    }}
                    query={{
                      key: CONSTANTS.ENV_VAR.GOOGLE_PLACES_API,
                      language: language,
                    }}
                    onFail={(error) => alert(error)}
                    styles={{
                      container: AddContentStyle.locationInputContainer,
                      description: AddContentStyle.locationDescription,
                      textInput: AddContentStyle.locationInput,
                      textInputContainer: AddContentStyle.locationInput,
                      predefinedPlacesDescription: AddContentStyle.predefinedPlacesDescription,
                      row: { zIndex: 10 },
                      listView: AddContentStyle.suggestionsList,
                    }}
                    // enablePoweredByContainer={false}
                    currentLocationLabel="Current location"
                    nearbyPlacesAPI="GooglePlacesSearch"
                    GooglePlacesSearchQuery={{
                      rankby: "distance",
                    }}
                    GooglePlacesDetailsQuery={{
                      fields: "geometry",
                    }}
                    filterReverseGeocodingByTypes={[
                      "locality",
                      "food",
                      "health",
                      "street_address",
                      "sublocality_level_3",
                      "administrative_area_level_3",
                      "country",
                      "health",
                      "street_number",
                    ]}
                    debounce={200}
                  />
                </View>
                <Label19Bold
                  style={[AddContentStyle.locationText, AddContentStyle.marginVertical5]}
                >
                  {translation("ADDCONTENT.CATEGORIES")}
                </Label19Bold>
                <View style={AddContentStyle.categoriesContainer}>
                  {categoryList?.length ? (
                    categoryList?.map((cat, key) => {
                      return (
                        <AddContentCategoryItem
                          title={translateCategoryName({ category_name: cat?.category_name })}
                          imgPath={cat?.photo_url}
                          onPress={() => {
                            dispatch(
                              toggleCategoryNewAlbum({
                                selectedVideoIndex,
                                categoryId: cat?.category_id,
                              }),
                            )
                          }}
                          catId={cat?.category_id}
                          key={cat?.category_id}
                          selectedVideoIndex={selectedVideoIndex}
                        />
                      )
                    })
                  ) : (
                    <></>
                  )}
                </View>
                {selectedVideoIndex === -1 && <View style={AddContentStyle.disableOverlay} />}
              </>
            )}
          </View>
          {!isOpen && (
            <View style={AddContentStyle.submitView}>
              <AppButton
                style={
                  !enable || postProgress || uploadingVideos || uPostProgress
                    ? AddContentStyle.btnDisable
                    : AddContentStyle.addPostBtn
                }
                textStyle={
                  !enable || postProgress || uploadingVideos || uPostProgress
                    ? AddContentStyle.btnTextDisable
                    : AddContentStyle.btnText
                }
                activeOpacity={0.85}
                btnTitle={translation("GENERAL.POST")}
                disabled={!enable || postProgress}
                onPress={albumUpdate ? onUpdate : onSubmit}
                loading={uploadingVideos || postProgress || uPostProgress}
              />
            </View>
          )}
        </KeyboardAwareScrollView>
      </KeyboardAwareView>
    </SafeAreaProvider>
  )
}

export default CreateContentScreen
