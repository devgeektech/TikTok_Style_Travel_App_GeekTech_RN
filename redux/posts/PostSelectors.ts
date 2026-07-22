export const postSelectors = {
  albumPosting: (state) => state.post.newAlbum,
  postsLoading: (state) => state.post.updatePost.progress,
  trendingLoading: (state) => state.post.loading,
  trendingNowContent: (state) => state.post.trendingNowContent,
  wishlistPosts: (state) => state.post.wishlistPosts,
  contentEndReached: (state) => state.post.endReached,
  currentPage: (state) => state.post.page,
  nearByLock: (state) => state.post.nearByLock,
  mapPostContent: (state) => state.post.mapPostContent,
  attractionsData: (state) => state.post.attractionsData,
  activities: (state) => state.post.activities,
}
