import { describe, expect, it } from 'vitest'
import { parsePhoto, parsePhotos } from './photoValidation'

describe('parsePhoto', () => {
  it('parses a valid photo', () => {
    expect(
      parsePhoto({
        albumId: 1,
        id: 2,
        title: 'test photo',
        url: 'https://example.com/full',
        thumbnailUrl: 'https://example.com/thumb',
      }),
    ).toEqual({
      albumId: 1,
      id: 2,
      title: 'test photo',
      url: 'https://example.com/full',
      thumbnailUrl: 'https://example.com/thumb',
    })
  })

  it('throws for invalid photo shape', () => {
    expect(() => parsePhoto({ id: 1 })).toThrow(/albumId/)
    expect(() => parsePhoto(null)).toThrow(/expected an object/)
  })
})

describe('parsePhotos', () => {
  it('throws when response is not an array', () => {
    expect(() => parsePhotos({})).toThrow(/expected an array/)
  })

  it('throws with index context for invalid items', () => {
    expect(() =>
      parsePhotos([
        {
          albumId: 1,
          id: 1,
          title: 'ok',
          url: 'https://example.com/1',
          thumbnailUrl: 'https://example.com/t1',
        },
        { id: 'bad' },
      ]),
    ).toThrow(/index 1/)
  })
})
