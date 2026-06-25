import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { fetchAlbumPhotos, fetchAllAlbumPhotos } from '../api/photos'
import { PHOTO_CONFIG } from '../config/photos'
import type { Photo } from '../types/photo'
import { filterPhotosByTitle } from '../utils/searchPhotos'
import { useAsyncPhotos } from './useAsyncPhotos'

export function usePhotoAlbum() {
  const [searchQuery, setSearchQuery] = useState('')
  const [selectedPhoto, setSelectedPhoto] = useState<Photo | null>(null)
  const [page, setPage] = useState(1)
  const lastFocusedPhotoIdRef = useRef<number | null>(null)

  const isSearching = searchQuery.length > 0
  const needsAllPhotos = isSearching || Boolean(selectedPhoto)

  const pageQuery = useAsyncPhotos({
    enabled: !isSearching,
    fetcher: (signal) => fetchAlbumPhotos(page, PHOTO_CONFIG.pageSize, signal),
    deps: [page, PHOTO_CONFIG.pageSize],
  })

  const allPhotosQuery = useAsyncPhotos({
    enabled: needsAllPhotos,
    fetcher: (signal) => fetchAllAlbumPhotos(signal),
    refetchOnReenable: false,
  })

  const photos = pageQuery.data?.photos ?? []
  const allPhotos = allPhotosQuery.data?.photos ?? null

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
      return photos
    }

    return filterPhotosByTitle(allPhotos ?? [], searchQuery)
  }, [allPhotos, isSearching, photos, searchQuery])

  const paginatedPhotos = useMemo(() => {
    if (!isSearching) {
      return filteredPhotos
    }

    const start = (page - 1) * PHOTO_CONFIG.pageSize
    return filteredPhotos.slice(start, start + PHOTO_CONFIG.pageSize)
  }, [filteredPhotos, isSearching, page])

  const splitViewPhotos = isSearching
    ? filteredPhotos
    : (allPhotos ?? photos)

  const totalPhotos = useMemo(() => {
    if (isSearching) {
      return filteredPhotos.length
    }

    if (pageQuery.data?.totalCount != null) {
      return pageQuery.data.totalCount
    }

    if (photos.length > 0 && photos.length < PHOTO_CONFIG.pageSize) {
      return (page - 1) * PHOTO_CONFIG.pageSize + photos.length
    }

    return 0
  }, [
    filteredPhotos.length,
    isSearching,
    page,
    pageQuery.data?.totalCount,
    photos.length,
  ])

  const totalPages = useMemo(
    () => Math.max(1, Math.ceil(totalPhotos / PHOTO_CONFIG.pageSize)),
    [totalPhotos],
  )

  const isGalleryLoading = isSearching
    ? allPhotosQuery.isLoading && !allPhotos
    : pageQuery.isLoading && photos.length === 0

  const isSplitViewLoading =
    Boolean(selectedPhoto) && allPhotosQuery.isLoading && !allPhotos && !isSearching

  const error = pageQuery.error ?? allPhotosQuery.error

  const retry = useCallback(() => {
    pageQuery.retry()
    allPhotosQuery.retry()
  }, [allPhotosQuery, pageQuery])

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

    return `Showing page ${page} of ${totalPages} (${filteredPhotos.length} on this page).`
  }, [
    error,
    filteredPhotos.length,
    isGalleryLoading,
    page,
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
    isPageLoading: pageQuery.isLoading,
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
