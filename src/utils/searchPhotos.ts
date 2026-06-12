export type TitleSegment = {
  text: string
  highlight: boolean
}

const WORD_SPLIT = /(\s+)/

export function sanitizeSearchQuery(query: string): string {
  return query.replace(/[^a-zA-Z]/g, '')
}

export function photoMatchesQuery(title: string, query: string): boolean {
  const term = sanitizeSearchQuery(query).toLowerCase()

  if (!term) {
    return true
  }

  return title
    .split(/\s+/)
    .some((word) => word.toLowerCase().includes(term))
}

export function getTitleSegments(title: string, query: string): TitleSegment[] {
  const term = sanitizeSearchQuery(query).toLowerCase()

  if (!term) {
    return [{ text: title, highlight: false }]
  }

  return title.split(WORD_SPLIT).map((part) => {
    const isWord = /\S/.test(part) && !/^\s+$/.test(part)
    const highlight = isWord && part.toLowerCase().includes(term)

    return { text: part, highlight }
  })
}

export function filterPhotosByTitle<T extends { title: string }>(
  photos: T[],
  query: string,
): T[] {
  const term = sanitizeSearchQuery(query)

  if (!term) {
    return photos
  }

  return photos.filter((photo) => photoMatchesQuery(photo.title, term))
}
