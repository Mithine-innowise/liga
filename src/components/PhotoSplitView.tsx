import { motion, useReducedMotion } from 'framer-motion'
import { useEffect } from 'react'
import styled from 'styled-components'
import type { Photo } from '../types/photo'
import { fadeUpTransition } from '../utils/motionConfig'
import { PhotoPreview } from './PhotoPreview'
import { PhotoThumbnailItem } from './PhotoThumbnailItem'

type PhotoSplitViewProps = {
  selectedPhoto: Photo
  photos: Photo[]
  query: string
  onSelectPhoto: (photo: Photo) => void
  onClose: () => void
}

const Layout = styled(motion.div)`
  display: grid;
  gap: ${({ theme }) => theme.spacing.xl};
  align-items: start;

  @media (min-width: ${({ theme }) => theme.breakpoints.tablet}) {
    grid-template-columns: 1fr ${({ theme }) => theme.layout.splitRailTablet};
  }

  @media (min-width: ${({ theme }) => theme.breakpoints.desktop}) {
    grid-template-columns: 1fr ${({ theme }) => theme.layout.splitRailDesktop};
  }
`

const ThumbnailRail = styled.aside`
  display: flex;
  flex-direction: column;
  gap: ${({ theme }) => theme.spacing.md};
  max-height: min(70vh, 40rem);
  overflow-y: auto;
  padding-right: ${({ theme }) => theme.spacing.xs};

  @media (max-width: ${({ theme }) => theme.breakpoints.tablet}) {
    flex-direction: row;
    overflow-x: auto;
    overflow-y: hidden;
    max-height: none;
    padding-bottom: ${({ theme }) => theme.spacing.xs};
  }
`

const RailHeading = styled.h2`
  margin: 0 0 ${({ theme }) => theme.spacing.sm};
  font-size: ${({ theme }) => theme.fontSizes.sm};
  font-weight: ${({ theme }) => theme.fontWeights.semibold};
  color: ${({ theme }) => theme.colors.text.status};

  @media (max-width: ${({ theme }) => theme.breakpoints.tablet}) {
    display: none;
  }
`

const MobileRailLabel = styled.p`
  display: none;
  margin: 0 0 ${({ theme }) => theme.spacing.sm};
  font-size: ${({ theme }) => theme.fontSizes.xs};
  font-weight: ${({ theme }) => theme.fontWeights.semibold};
  color: ${({ theme }) => theme.colors.text.status};

  @media (max-width: ${({ theme }) => theme.breakpoints.tablet}) {
    display: block;
  }
`

const RailPanel = styled(motion.div)`
  min-width: 0;
`

export function PhotoSplitView({
  selectedPhoto,
  photos,
  query,
  onSelectPhoto,
  onClose,
}: PhotoSplitViewProps) {
  const shouldReduceMotion = useReducedMotion()

  useEffect(() => {
    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === 'Escape') {
        onClose()
      }
    }

    window.addEventListener('keydown', handleKeyDown)

    return () => {
      window.removeEventListener('keydown', handleKeyDown)
    }
  }, [onClose])

  return (
    <Layout
      initial={shouldReduceMotion ? false : { opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={shouldReduceMotion ? { duration: 0 } : fadeUpTransition}
    >
      <PhotoPreview photo={selectedPhoto} query={query} onClose={onClose} />
      <RailPanel
        initial={shouldReduceMotion ? false : { opacity: 0, x: 16 }}
        animate={{ opacity: 1, x: 0 }}
        transition={
          shouldReduceMotion
            ? { duration: 0 }
            : { ...fadeUpTransition, delay: 0.1 }
        }
      >
        <RailHeading id="thumbnail-rail-heading">All photos</RailHeading>
        <MobileRailLabel>Swipe to browse photos</MobileRailLabel>
        <ThumbnailRail
          aria-label="Photo thumbnails"
          aria-labelledby="thumbnail-rail-heading"
        >
          {photos.map((photo) => (
            <PhotoThumbnailItem
              key={photo.id}
              photo={photo}
              isSelected={photo.id === selectedPhoto.id}
              onSelect={onSelectPhoto}
            />
          ))}
        </ThumbnailRail>
      </RailPanel>
    </Layout>
  )
}
