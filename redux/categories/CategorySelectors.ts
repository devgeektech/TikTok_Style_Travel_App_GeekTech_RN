export const categoriesSelectors = {
  categoryList: (state) => state.categories.categoryList,
  categoryLoading: (state) => state.categories.loading,
  musicCategoryList: (state) => state.categories.musicCategoryList,
  musicCategoryLoading: (state) => state.categories.musicCategoryLoading,
  songsLoading: (state) => state.categories.songsLoading,
  songsList: (state) => state.categories.songsList,
  allSongs: (state) => state.categories.allSongs,
}
