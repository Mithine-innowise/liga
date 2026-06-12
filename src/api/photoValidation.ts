import type { Photo } from '../types/photo'

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null
}

function isNonEmptyString(value: unknown): value is string {
  return typeof value === 'string' && value.trim().length > 0
}

export function parsePhoto(value: unknown): Photo {
  if (!isRecord(value)) {
    throw new Error('Invalid photo: expected an object')
  }

  const { albumId, id, title, url, thumbnailUrl } = value

  if (typeof albumId !== 'number' || !Number.isFinite(albumId)) {
    throw new Error('Invalid photo: albumId must be a number')
  }

  if (typeof id !== 'number' || !Number.isFinite(id)) {
    throw new Error('Invalid photo: id must be a number')
  }

  if (!isNonEmptyString(title)) {
    throw new Error('Invalid photo: title must be a non-empty string')
  }

  if (!isNonEmptyString(url)) {
    throw new Error('Invalid photo: url must be a non-empty string')
  }

  if (!isNonEmptyString(thumbnailUrl)) {
    throw new Error('Invalid photo: thumbnailUrl must be a non-empty string')
  }

  return { albumId, id, title, url, thumbnailUrl }
}

export function parsePhotos(value: unknown): Photo[] {
  if (!Array.isArray(value)) {
    throw new Error('Invalid API response: expected an array of photos')
  }

  return value.map((item, index) => {
    try {
      return parsePhoto(item)
    } catch (error) {
      const message =
        error instanceof Error ? error.message : 'Unknown validation error'
      throw new Error(`Invalid photo at index ${index}: ${message}`)
    }
  })
}
