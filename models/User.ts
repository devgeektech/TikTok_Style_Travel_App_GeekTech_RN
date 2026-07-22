import { Album } from "./Album"
import { Place } from "./Place"
import { Post } from "./Post"

export interface User {
  user_id?: Number
  username?: string
  email?: string
  birthdate?: string
  current_location?: string
  gender?: string
  thumbnail?: string
  bio?: string
  airport?: string
  likes_notifications_enabled?: Boolean
  followers_notifications_enabled?: Boolean
  trips_notifications_enabled?: Boolean
  token?: string
  followers?: FollowerFollowing
  followings?: FollowerFollowing
  UserCountries?: any[]
}

export interface FollowerFollowing {
  count?: Number
  users: User[]
}

export interface searchItUser {
  loading: boolean
  data: User
  followers: User[]
  followings: User[]
  albums: Album[]
  places: Place[]
  destinations: []
  travellers: User[]
  reel?: Post[]
  UserCountries: any[]
}
