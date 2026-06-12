import { describe, expect, it } from 'vitest'
import { getPaginatedPhotosUrl } from '../config/photos'
import { getPhotosUrl, withReliableImageUrls } from './photos'

describe('getPhotosUrl', () => {
  it('builds a paginated album photos URL', () => {
    expect(getPhotosUrl(2, 12)).toBe(getPaginatedPhotosUrl(2, 12))
    expect(getPhotosUrl(2, 12)).toBe(
      'https://jsonplaceholder.typicode.com/photos?albumId=1&_page=2&_limit=12',
    )
  })
})

describe('withReliableImageUrls', () => {
  it('replaces placeholder URLs with picsum URLs', () => {
    const photo = withReliableImageUrls({
      albumId: 1,
      id: 5,
      title: 'test',
      url: 'https://via.placeholder.com/600',
      thumbnailUrl: 'https://via.placeholder.com/150',
    })

    expect(photo.thumbnailUrl).toBe(
      'https://picsum.photos/seed/album-5/150/150',
    )
    expect(photo.url).toBe('https://picsum.photos/seed/album-5/600/400')
  })
})
