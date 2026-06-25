import { afterEach, describe, expect, it, vi } from 'vitest'
import { getPaginatedPhotosUrl } from '../config/photos'
import { fetchAlbumPhotos, getPhotosUrl, withReliableImageUrls } from './photos'

afterEach(() => {
  vi.restoreAllMocks()
})

describe('getPhotosUrl', () => {
  it('builds a paginated album photos URL', () => {
    expect(getPhotosUrl(2, 12)).toBe(getPaginatedPhotosUrl(2, 12))
    expect(getPhotosUrl(2, 12)).toBe(
      'https://jsonplaceholder.typicode.com/photos?albumId=1&_page=2&_limit=12',
    )
  })
})

describe('fetchAlbumPhotos', () => {
  it('reads totalCount from the X-Total-Count response header', async () => {
    vi.spyOn(globalThis, 'fetch').mockResolvedValue({
      ok: true,
      headers: new Headers({ 'X-Total-Count': '50' }),
      json: async () => [
        {
          albumId: 1,
          id: 1,
          title: 'test photo',
          url: 'https://example.com/1',
          thumbnailUrl: 'https://example.com/thumb/1',
        },
      ],
    } as Response)

    const result = await fetchAlbumPhotos(1, 12)

    expect(result.totalCount).toBe(50)
    expect(result.photos).toHaveLength(1)
    expect(result.photos[0]?.title).toBe('test photo')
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
