import { useState } from "react"
import { posts } from "@api/Endpoint"
import { axiosInstance } from "@api/axios"
export function usePostLikers() {
  const [likers, setLikers] = useState([])
  const [loading, setLoading] = useState(false)

  const getPostLikers = async (postId: Number) => {
    setLoading(true)
    try {
      const response = await axiosInstance.get(posts.GET_POST_LIKERS, {
        params: { postId: postId },
      })
      setLikers(response.data)
      setLoading(false)
    } catch (error) {
      alert(error?.message)
      setLoading(false)
    }
  }

  return {
    likers,
    loading,
    getPostLikers,
  }
}
