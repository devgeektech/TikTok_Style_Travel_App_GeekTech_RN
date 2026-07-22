import { Place } from "./Place"
import { Like } from "./Like"
import { PostByCategory } from "./PostByCategory"
export interface Post {
  post_id: Number
  user_id: Number
  place_id: Number
  description: string
  fileStorage_url: string
  thumnail_url?: string
  days: string
  album_id: string
  place?: Place
  likes?: Like[]
  post_by_categories: PostByCategory[]
}
