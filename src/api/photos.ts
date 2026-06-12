import { PHOTO_CONFIG, getAllAlbumPhotosUrl, getPaginatedPhotosUrl } from '../config/photos'
import type { Photo } from '../types/photo'
import { parsePhotos } from './photoValidation'

export { getPaginatedPhotosUrl as getPhotosUrl, PHOTO_CONFIG }

export type FetchPhotosResult = {
  photos: Photo[]
}

async function requestPhotos(
  url: string,
  signal?: AbortSignal,
): Promise<Photo[]> {
  const response = await fetch(url, { signal })

  if (!response.ok) {
    throw new Error(`Failed to load photos (${response.status})`)
  }

  const raw = await response.json()
  return parsePhotos(raw)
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
  page: number,
  limit: number = PHOTO_CONFIG.pageSize,
  signal?: AbortSignal,
): Promise<FetchPhotosResult> {
  const photos = await requestPhotos(
    getPaginatedPhotosUrl(page, limit),
    signal,
  )

  return { photos: normalizePhotos(photos) }
};

export async function fetchAllAlbumPhotos(
  signal?: AbortSignal,
): Promise<FetchPhotosResult> {
  const photos = await requestPhotos(getAllAlbumPhotosUrl(), signal)

  return { photos: normalizePhotos(photos) }
}
