import { afterEach, describe, expect, it, vi } from 'vitest'
import { getAlbumPhotosUrl } from '../config/photos'
import { fetchAlbumPhotos, withReliableImageUrls } from './photos'

afterEach(() => {
  vi.restoreAllMocks()
})

describe('getAlbumPhotosUrl', () => {
  it('builds the album photos URL', () => {
    expect(getAlbumPhotosUrl()).toBe(
      'https://jsonplaceholder.typicode.com/albums/1/photos',
    )
  })
})

describe('fetchAlbumPhotos', () => {
  it('parses and normalizes photos from the album endpoint', async () => {
    vi.spyOn(globalThis, 'fetch').mockResolvedValue({
      ok: true,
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

    const result = await fetchAlbumPhotos()

    expect(globalThis.fetch).toHaveBeenCalledWith(
      getAlbumPhotosUrl(),
      expect.objectContaining({}),
    )
    expect(result.photos).toHaveLength(1)
    expect(result.photos[0]?.title).toBe('test photo')
    expect(result.photos[0]?.url).toBe(
      'https://picsum.photos/seed/album-1/600/400',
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
