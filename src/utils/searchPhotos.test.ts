import { describe, expect, it } from 'vitest'
import {
  filterPhotosByTitle,
  getTitleSegments,
  photoMatchesQuery,
  sanitizeSearchQuery,
} from './searchPhotos'

describe('sanitizeSearchQuery', () => {
  it('removes non-alphabetic characters', () => {
    expect(sanitizeSearchQuery('fun!123')).toBe('fun')
    expect(sanitizeSearchQuery('accu-mus')).toBe('accumus')
  })
})

describe('photoMatchesQuery', () => {
  it('matches when a whole word contains the search term', () => {
    expect(photoMatchesQuery('accusamus beatae ad facilis', 'accu')).toBe(true)
  })

  it('matches multiple words containing the search term', () => {
    expect(photoMatchesQuery('refunds are not a fun time', 'fun')).toBe(true)
  })

  it('does not match across word boundaries', () => {
    expect(photoMatchesQuery('something fu n happened', 'fun')).toBe(false)
  })

  it('is case-insensitive', () => {
    expect(photoMatchesQuery('FUN times', 'fun')).toBe(true)
  })

  it('returns true for an empty query', () => {
    expect(photoMatchesQuery('any title', '')).toBe(true)
  })
})

describe('getTitleSegments', () => {
  it('italicizes the entire matching word for partial matches', () => {
    expect(getTitleSegments('accusamus beatae', 'accu')).toEqual([
      { text: 'accusamus', highlight: true },
      { text: ' ', highlight: false },
      { text: 'beatae', highlight: false },
    ])
  })

  it('italicizes every word that contains the search term', () => {
    expect(getTitleSegments('refunds are not a fun time', 'fun')).toEqual([
      { text: 'refunds', highlight: true },
      { text: ' ', highlight: false },
      { text: 'are', highlight: false },
      { text: ' ', highlight: false },
      { text: 'not', highlight: false },
      { text: ' ', highlight: false },
      { text: 'a', highlight: false },
      { text: ' ', highlight: false },
      { text: 'fun', highlight: true },
      { text: ' ', highlight: false },
      { text: 'time', highlight: false },
    ])
  })

  it('does not highlight split substrings across separate words', () => {
    const segments = getTitleSegments('something fu n happened', 'fun')

    expect(segments.some((segment) => segment.highlight)).toBe(false)
  })

  it('returns the full title when the query is empty', () => {
    expect(getTitleSegments('accusamus beatae', '')).toEqual([
      { text: 'accusamus beatae', highlight: false },
    ])
  })
})

describe('filterPhotosByTitle', () => {
  const photos = [
    { id: 1, title: 'accusamus beatae ad facilis' },
    { id: 2, title: 'reprehenderit est deserunt velit' },
    { id: 3, title: 'refunds are not a fun time' },
  ]

  it('returns all photos when the query is empty', () => {
    expect(filterPhotosByTitle(photos, '')).toHaveLength(3)
  })

  it('filters photos by matching whole words', () => {
    expect(filterPhotosByTitle(photos, 'accu')).toEqual([photos[0]])
    expect(filterPhotosByTitle(photos, 'fun')).toEqual([photos[2]])
  })
})
