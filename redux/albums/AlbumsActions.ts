import { Actions, IAlbumTypes } from "./IAlbumsTypes"

export function getUserAlbums(): Actions {
  return {
    type: IAlbumTypes.GET_USER_ALBUMS,
  }
}
export function getUserAlbumsStart(): Actions {
  return {
    type: IAlbumTypes.GET_USER_ALBUMS_START,
  }
}
export function getUserAlbumsSuccess(payload): Actions {
  return {
    type: IAlbumTypes.GET_USER_ALBUMS_SUCESS,
    payload,
  }
}
export function getUserAlbumsFailed(): Actions {
  return {
    type: IAlbumTypes.GET_USER_ALBUMS_FAILED,
  }
}
export function postLikeDislike(payload): Actions {
  return {
    type: IAlbumTypes.POST_LIKED_STATUS,
    payload,
  }
}
export function postLikeDislikeSuccess(payload): Actions {
  return {
    type: IAlbumTypes.POST_LIKED_STATUS_SUCESS,
    payload,
  }
}
export function postLikeDislikeFailed(): Actions {
  return {
    type: IAlbumTypes.POST_LIKED_STATUS_FAILED,
  }
}
export function updateAlbum(payload): Actions {
  return {
    type: IAlbumTypes.UPDATE_ALBUM,
    payload,
  }
}
export function setSearchedUserAlbums(payload): Actions {
  return {
    type: IAlbumTypes.SET_SEARCHED_USER_ALBUMS,
    payload,
  }
}

export function deleteAlbumFromStore(payload): Actions {
  return {
    type: IAlbumTypes.DELETE_ALBUM,
    payload,
  }
}

export function setCurrentVideoPosition(payload): Actions {
  return {
    type: IAlbumTypes.SET_CURRENT_VIDEO_POSITION,
    payload,
  }
}

export function uploadThumbnail(payload): Actions {
  return {
    type: IAlbumTypes.UPLOAD_THUMBNAIL,
    payload,
  }
}

export function increaseCurrentVideoPosition(): Actions {
  return {
    type: IAlbumTypes.INCREASE_CURRENT_VIDEO_POSITION,
  }
}

export function setCurrentAlbum(payload): Actions {
  return {
    type: IAlbumTypes.SET_CURRENT_ALBUM,
    payload,
  }
}

export function uploadAlbumStart(payload): Actions {
  return {
    type: IAlbumTypes.UPLOAD_ALBUM_START,
    payload,
  }
}
export function uploadAlbumSuccess(): Actions {
  return {
    type: IAlbumTypes.UPLOAD_ALBUM_SUCCESS,
  }
}
export function uploadAlbumFailed(): Actions {
  return {
    type: IAlbumTypes.UPLOAD_ALBUM_FAIL,
  }
}

export function editAlbumStart(payload): Actions {
  return {
    type: IAlbumTypes.EDIT_ALBUM_START,
    payload,
  }
}
export function editAlbumSuccess(): Actions {
  return {
    type: IAlbumTypes.EDIT_ALBUM_SUCCESS,
  }
}
export function editAlbumFailed(): Actions {
  return {
    type: IAlbumTypes.EDIT_ALBUM_FAIL,
  }
}

export function updateAlbumProgress(payload): Actions {
  return {
    type: IAlbumTypes.UPDATE_ALBUM_PROGRESS,
    payload,
  }
}

export function newAlbumStart(): Actions {
  return {
    type: IAlbumTypes.NEW_ALBUM_START,
  }
}

export function changeTitleNewAlbum(payload): Actions {
  return {
    type: IAlbumTypes.CHANGE_TITLE_NEW_ALBUM,
    payload,
  }
}

export function changeCommentNewAlbum(payload): Actions {
  return {
    type: IAlbumTypes.CHANGE_COMMENT_NEW_ALBUM,
    payload,
  }
}
export function addPostNewAlbum(payload): Actions {
  return {
    type: IAlbumTypes.ADD_POST_TO_NEW_ALBUM,
    payload,
  }
}

export function changeDayNewAlbum(payload): Actions {
  return {
    type: IAlbumTypes.CHANGE_DAY_NEW_ALBUM,
    payload,
  }
}

export function toggleCategoryNewAlbum(payload): Actions {
  return {
    type: IAlbumTypes.TOGGLE_CATEGORY_NEW_ALBUM,
    payload,
  }
}

export function changeGoogleInputNewAlbum(payload): Actions {
  return {
    type: IAlbumTypes.CHANGE_GOOGLE_INPUT_NEW_ALBUM,
    payload,
  }
}

export function changeThumbnailNewAlbum(payload): Actions {
  return {
    type: IAlbumTypes.CHANGE_THUMBNAIL_NEW_ALBUM,
    payload,
  }
}
export function setPostThumbnail(payload): Actions {
  return {
    type: IAlbumTypes.SET_POST_THUMBNAIL,
    payload,
  }
}
export function getRecommendedLocations(payload): Actions {
  return {
    type: IAlbumTypes.GET_RECOMMENDED_LOCATIONS,
    payload,
  }
}
export function setRecommendedLocations(payload): Actions {
  return {
    type: IAlbumTypes.SET_RECOMMENDED_LOCATIONS,
    payload,
  }
}

export function setCurrentlyUploading(payload): Actions {
  return {
    type: IAlbumTypes.SET_CURRENTLY_UPLOADING,
    payload,
  }
}
export function setEnableButton(payload): Actions {
  return {
    type: IAlbumTypes.SET_ENABLE_BUTTON,
    payload,
  }
}

export function refreshAlbum(): Actions {
  return {
    type: IAlbumTypes.REFRESH_ALBUM,
  }
}

export function setRefreshLoading(payload): Actions {
  return {
    type: IAlbumTypes.SET_REFRESH_LOADING,
    payload,
  }
}
