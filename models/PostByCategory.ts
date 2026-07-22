import { Category } from "./Category"
export interface PostByCategory {
  id: Number
  category_id: Number
  post_id: Number
  category?: Category
}
