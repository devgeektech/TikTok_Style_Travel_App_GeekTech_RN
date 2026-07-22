export const albumSelectors = {
  videoPosition: (state) => state.albums.currentPositionVideo,
  albumUploadProgress: (state) => state.albums.albumUploadProgress,
  searchedUserAlbums: (state) => state.albums.searchedUserAlbums,
  myAlbums: (state) => state.albums.userAlbums.data,
  newAlbum: (state) => state.albums.newAlbum,
  albumUploading: (state) => state.albums.currentlyUploading,
  buttonEnabled: (state) => state.albums.buttonEnabled,
  albumsRefreshing: (state) => state.albums.refreshing,
}
