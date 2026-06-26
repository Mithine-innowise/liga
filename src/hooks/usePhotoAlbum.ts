import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { fetchAlbumPhotos } from '../api/photos'
import { PHOTO_CONFIG } from '../config/photos'
import type { Photo } from '../types/photo'
import { filterPhotosByTitle } from '../utils/searchPhotos'
import { useAsyncPhotos } from './useAsyncPhotos'

export function usePhotoAlbum() {
  const [searchQuery, setSearchQuery] = useState('')
  const [selectedPhoto, setSelectedPhoto] = useState<Photo | null>(null)
  const [page, setPage] = useState(1)
  const lastFocusedPhotoIdRef = useRef<number | null>(null)

  const albumQuery = useAsyncPhotos({
    enabled: true,
    fetcher: (signal) => fetchAlbumPhotos(signal),
  })

  const allPhotos = albumQuery.data?.photos ?? []
  const isSearching = searchQuery.length > 0

  const handleSearchChange = useCallback((query: string) => {
    setSelectedPhoto(null)
    setSearchQuery(query)
  }, [])

  useEffect(() => {
    setPage(1)
  }, [searchQuery])

  const openPhoto = useCallback((photo: Photo) => {
    lastFocusedPhotoIdRef.current = photo.id
    setSelectedPhoto(photo)
  }, [])

  const closePhoto = useCallback(() => {
    const photoId = lastFocusedPhotoIdRef.current
    setSelectedPhoto(null)

    window.setTimeout(() => {
      if (photoId !== null) {
        const trigger = document.querySelector<HTMLElement>(
          `[data-photo-focus-id="${photoId}"]`,
        )
        trigger?.focus()
      }

      lastFocusedPhotoIdRef.current = null
    }, 0)
  }, [])

  const filteredPhotos = useMemo(() => {
    if (!isSearching) {
      return allPhotos
    }

    return filterPhotosByTitle(allPhotos, searchQuery)
  }, [allPhotos, isSearching, searchQuery])

  const paginatedPhotos = useMemo(() => {
    const start = (page - 1) * PHOTO_CONFIG.pageSize
    return filteredPhotos.slice(start, start + PHOTO_CONFIG.pageSize)
  }, [filteredPhotos, page])

  const splitViewPhotos = filteredPhotos

  const totalPhotos = filteredPhotos.length

  const totalPages = useMemo(
    () => Math.max(1, Math.ceil(totalPhotos / PHOTO_CONFIG.pageSize)),
    [totalPhotos],
  )

  const isGalleryLoading = albumQuery.isLoading && allPhotos.length === 0

  const isSplitViewLoading =
    Boolean(selectedPhoto) && albumQuery.isLoading && allPhotos.length === 0

  const error = albumQuery.error

  const retry = albumQuery.retry

  const resultsMessage = useMemo(() => {
    if (isGalleryLoading) {
      return 'Loading photos...'
    }

    if (error) {
      return 'Unable to load photos.'
    }

    if (filteredPhotos.length === 0) {
      return searchQuery
        ? `No photos match "${searchQuery}".`
        : 'No photos available.'
    }

    const photoLabel = filteredPhotos.length === 1 ? 'photo' : 'photos'

    if (selectedPhoto) {
      return `Viewing full size: ${selectedPhoto.title}`
    }

    if (searchQuery) {
      return `${filteredPhotos.length} ${photoLabel} match "${searchQuery}".`
    }

    return `Showing page ${page} of ${totalPages} (${paginatedPhotos.length} on this page).`
  }, [
    error,
    filteredPhotos.length,
    isGalleryLoading,
    page,
    paginatedPhotos.length,
    searchQuery,
    selectedPhoto,
    totalPages,
  ])

  return {
    searchQuery,
    selectedPhoto,
    page,
    paginatedPhotos,
    splitViewPhotos,
    totalPages,
    isGalleryLoading,
    isSplitViewLoading,
    isPageLoading: false,
    error,
    resultsMessage,
    handleSearchChange,
    openPhoto,
    closePhoto,
    setPage,
    setSelectedPhoto,
    retry,
  }
}
