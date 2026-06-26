import { PHOTO_CONFIG, getAlbumPhotosUrl } from '../config/photos'
import type { Photo } from '../types/photo'
import { parsePhotos } from './photoValidation'

export { getAlbumPhotosUrl, PHOTO_CONFIG }

export type FetchPhotosResult = {
  photos: Photo[]
}

export function withReliableImageUrls(photo: Photo): Photo {
  const seed = `album-${photo.id}`
  const { imageProviderBaseUrl, thumbnailSize, fullSize } = PHOTO_CONFIG

  return {
    ...photo,
    thumbnailUrl: `${imageProviderBaseUrl}/${seed}/${thumbnailSize.width}/${thumbnailSize.height}`,
    url: `${imageProviderBaseUrl}/${seed}/${fullSize.width}/${fullSize.height}`,
  }
}

function normalizePhotos(photos: Photo[]): Photo[] {
  return photos.map(withReliableImageUrls)
}

export async function fetchAlbumPhotos(
  signal?: AbortSignal,
): Promise<FetchPhotosResult> {
  const response = await fetch(getAlbumPhotosUrl(), { signal })

  if (!response.ok) {
    throw new Error(`Failed to load photos (${response.status})`)
  }

  const raw = await response.json()

  return { photos: normalizePhotos(parsePhotos(raw)) }
}
