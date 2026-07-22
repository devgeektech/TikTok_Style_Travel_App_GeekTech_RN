import { Category } from "./../../models/Category"
import { CommunityUser } from "@models/CommunityUser"
import { User, searchItUser } from "./../../models/User"
import { MusicCategory } from "@models/MusicCategory"
import { MusicSubCategory } from "@models/MusicSubCategory"
import { Song } from "@models/Song"
import { Like } from "@models/Like"
import { LanguagesTypes } from "@helpers/constant"

declare global {
  interface RootState {
    community: CommunityState
    category: CategoryState
    notification: NotificationState
    // auth: AuthState
    //all the main state and so on
  }

  interface CommunityState {
    communityList: CommunityUser[]
    loading: boolean
    refreshLoading: boolean
  }
  interface ComplaintState {
    loading: boolean
    success: boolean
  }
  interface MusicCategoryWithSubCategory extends MusicCategory {
    subCategories: MusicSubCategory[]
  }
  interface CategoryState {
    categoryList: Category[]
    loading: boolean
    musicCategoryLoading: boolean
    musicCategoryList: MusicCategoryWithSubCategory[]
    songsLoading: boolean
    songsList: Song[]
    allSongs: Song[]
  }
  interface NotificationState {
    notificationList: Notification[]
    loading: boolean
  }

  interface UserState {
    searchItUser: searchItUser
    followers: User[]
    followings: User[]
    language: string
    profileData: User
    loading: boolean
    profileLoaded: boolean
    problemReported: boolean
    personalDataUpdated: boolean
    likesList: Like[],
    goLink: string
  }
}
