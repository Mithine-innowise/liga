import { motion, useReducedMotion } from 'framer-motion'
import styled from 'styled-components'
import { fadeTransition } from '../utils/motionConfig'
import type { Photo } from '../types/photo'
import { Pagination } from './Pagination'
import { PhotoCard } from './PhotoCard'
import { PhotoGridSkeleton } from './PhotoGridSkeleton'

type PhotoGalleryProps = {
  photos: Photo[]
  searchQuery: string
  page: number
  totalPages: number
  isLoading: boolean
  isPageLoading: boolean
  onPageChange: (page: number) => void
  onViewFullSize: (photo: Photo) => void
}

const AnimatedView = styled(motion.div)`
  width: 100%;
`

const Grid = styled.section`
  display: grid;
  grid-template-columns: repeat(
    auto-fill,
    minmax(${({ theme }) => theme.layout.gridMinColumn}, 1fr)
  );
  gap: ${({ theme }) => theme.spacing.xl};
`

const EmptyState = styled.p`
  margin: 0;
  padding: ${({ theme }) => theme.spacing['2xl']};
  text-align: center;
  color: ${({ theme }) => theme.colors.text.muted};
  background: ${({ theme }) => theme.colors.background.subtle};
  border-radius: ${({ theme }) => theme.radii.lg};
  border: 1px dashed ${({ theme }) => theme.colors.border.dashed};
`

export function PhotoGallery({
  photos,
  searchQuery,
  page,
  totalPages,
  isLoading,
  isPageLoading,
  onPageChange,
  onViewFullSize,
}: PhotoGalleryProps) {
  const shouldReduceMotion = useReducedMotion()
  const viewTransition = shouldReduceMotion ? { duration: 0 } : fadeTransition

  if (isLoading) {
    return <PhotoGridSkeleton />
  }

  if (photos.length === 0) {
    return (
      <AnimatedView
        initial={shouldReduceMotion ? false : { opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={viewTransition}
      >
        <EmptyState>No matching photos to display.</EmptyState>
      </AnimatedView>
    )
  }

  return (
    <AnimatedView
      key={`gallery-${page}-${searchQuery}`}
      initial={shouldReduceMotion ? false : { opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={viewTransition}
    >
      <Grid aria-label="Photo results" aria-busy={isPageLoading}>
        {photos.map((photo, index) => (
          <PhotoCard
            key={photo.id}
            photo={photo}
            query={searchQuery}
            index={index}
            onViewFullSize={onViewFullSize}
          />
        ))}
      </Grid>

      {totalPages > 1 && (
        <Pagination
          page={page}
          totalPages={totalPages}
          onPageChange={onPageChange}
          isLoading={isPageLoading}
        />
      )}
    </AnimatedView>
  )
}
