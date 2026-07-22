export const wishlistSelectors = {
  wishlistLoading: (state) => state.wishlist.loading,
  wishlists: (state) => state.wishlist.data,
  wishlist: (state) => state.wishlist.wishlist,
  wishlistSearchText: (state) => state.wishlist.searchText,
  wishlistAlbums: (state) => state.wishlist.wishlistAlbums,
  mapDetail: (state) => state.wishlist.mapDetail,
}
