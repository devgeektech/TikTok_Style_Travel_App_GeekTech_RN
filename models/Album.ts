import { Post } from "./Post"
export interface Album {
  album_id: Number
  album_name: string
  user_id: Number
  thumbnail: string
  days: string
  posts?: Post[]
}
