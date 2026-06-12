import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import styled from 'styled-components'
import { usePhotoAlbum } from '../hooks/usePhotoAlbum'
import { fadeTransition } from '../utils/motionConfig'
import { PhotoAlbumError } from './PhotoAlbumError'
import { PhotoGallery } from './PhotoGallery'
import { PhotoGridSkeleton } from './PhotoGridSkeleton'
import { PhotoSplitView } from './PhotoSplitView'
import { SearchBar } from './SearchBar'

const Page = styled.main`
  max-width: ${({ theme }) => theme.layout.maxWidth};
  margin: 0 auto;
  padding: ${({ theme }) => theme.spacing['2xl']}
    ${({ theme }) => theme.spacing.xl} ${({ theme }) => theme.spacing['3xl']};
`

const Header = styled.header`
  margin-bottom: ${({ theme }) => theme.spacing['2xl']};
`

const Heading = styled.h1`
  margin: 0 0 ${({ theme }) => theme.spacing.sm};
  font-size: ${({ theme }) => theme.fontSizes.heading};
  color: ${({ theme }) => theme.colors.text.primary};
`

const Subheading = styled.p`
  margin: 0;
  color: ${({ theme }) => theme.colors.text.secondary};
  font-size: ${({ theme }) => theme.fontSizes.lg};
`

const StatusMessage = styled.p`
  margin: 0 0 ${({ theme }) => theme.spacing.xl};
  color: ${({ theme }) => theme.colors.text.status};
  font-size: ${({ theme }) => theme.fontSizes.sm};
`

const AnimatedView = styled(motion.div)`
  width: 100%;
`

export function PhotoAlbum() {
  const album = usePhotoAlbum()
  const shouldReduceMotion = useReducedMotion()
  const viewTransition = shouldReduceMotion ? { duration: 0 } : fadeTransition

  const showSplitView =
    album.selectedPhoto && album.splitViewPhotos.length > 0 && !album.error

  return (
    <Page>
      <Header>
        <Heading>Photo Album</Heading>
        <Subheading>
          Browse album photos and search titles by matching whole words.
        </Subheading>
      </Header>

      <SearchBar value={album.searchQuery} onChange={album.handleSearchChange} />

      <StatusMessage aria-live="polite" aria-atomic="true">
        {album.resultsMessage}
      </StatusMessage>

      {album.error && (
        <PhotoAlbumError message={album.error} onRetry={album.retry} />
      )}

      <AnimatePresence mode="wait">
        {showSplitView && album.selectedPhoto && (
          <AnimatedView
            key="split-view"
            initial={shouldReduceMotion ? false : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={shouldReduceMotion ? undefined : { opacity: 0, y: -8 }}
            transition={viewTransition}
          >
            {album.isSplitViewLoading ? (
              <PhotoGridSkeleton count={4} />
            ) : (
              <PhotoSplitView
                selectedPhoto={album.selectedPhoto}
                photos={album.splitViewPhotos}
                query={album.searchQuery}
                onSelectPhoto={album.setSelectedPhoto}
                onClose={album.closePhoto}
              />
            )}
          </AnimatedView>
        )}

        {!album.selectedPhoto && (
          <AnimatedView
            key="gallery-view"
            initial={shouldReduceMotion ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={shouldReduceMotion ? undefined : { opacity: 0 }}
            transition={viewTransition}
          >
            <PhotoGallery
              photos={album.paginatedPhotos}
              searchQuery={album.searchQuery}
              page={album.page}
              totalPages={album.totalPages}
              isLoading={album.isGalleryLoading}
              isPageLoading={album.isPageLoading}
              onPageChange={album.setPage}
              onViewFullSize={album.openPhoto}
            />
          </AnimatedView>
        )}
      </AnimatePresence>
    </Page>
  )
}
