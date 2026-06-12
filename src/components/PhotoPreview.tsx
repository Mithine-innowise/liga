import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { useEffect, useRef } from 'react'
import styled from 'styled-components'
import type { Photo } from '../types/photo'
import { imageCrossfadeTransition } from '../utils/motionConfig'
import { HighlightedTitle } from './HighlightedTitle'

type PhotoPreviewProps = {
  photo: Photo
  query: string
  onClose: () => void
}

const Panel = styled.section`
  position: relative;
  background: ${({ theme }) => theme.colors.background.surface};
  border: 1px solid ${({ theme }) => theme.colors.border.default};
  border-radius: ${({ theme }) => theme.radii.lg};
  padding: ${({ theme }) => theme.spacing.lg};
  box-shadow: ${({ theme }) => theme.colors.shadow.card};
`

const CloseButton = styled(motion.button)`
  position: absolute;
  top: ${({ theme }) => theme.spacing.md};
  right: ${({ theme }) => theme.spacing.md};
  z-index: ${({ theme }) => theme.zIndex.closeButton};
  display: flex;
  align-items: center;
  justify-content: center;
  width: ${({ theme }) => theme.layout.closeButtonSize};
  height: ${({ theme }) => theme.layout.closeButtonSize};
  padding: 0;
  font-size: ${({ theme }) => theme.fontSizes.xl};
  line-height: 1;
  color: ${({ theme }) => theme.colors.text.primary};
  background: ${({ theme }) => theme.colors.background.surface};
  border: 2px solid ${({ theme }) => theme.colors.border.input};
  border-radius: ${({ theme }) => theme.radii.md};
  cursor: pointer;

  &:hover {
    border-color: ${({ theme }) => theme.colors.brand.primary};
    color: ${({ theme }) => theme.colors.brand.primary};
  }

  &:focus-visible {
    outline: ${({ theme }) => theme.focus.ringWidth} solid
      ${({ theme }) => theme.colors.brand.primary};
    outline-offset: ${({ theme }) => theme.focus.ringOffset};
  }
`

const Figure = styled.figure`
  margin: 0;
`

const ImageWrapper = styled.div`
  position: relative;
  display: flex;
  align-items: center;
  justify-content: center;
  min-height: 12rem;
  max-height: min(70vh, 40rem);
  margin-bottom: ${({ theme }) => theme.spacing.lg};
  background: ${({ theme }) => theme.colors.background.image};
  border-radius: ${({ theme }) => theme.radii.md};
  overflow: hidden;
`

const FullImage = styled(motion.img)`
  max-width: 100%;
  max-height: min(70vh, 40rem);
  width: auto;
  height: auto;
  object-fit: contain;
  display: block;
`

const Title = styled(motion.figcaption)`
  margin: 0;
  font-size: ${({ theme }) => theme.fontSizes.lg};
  line-height: 1.5;
  font-weight: ${({ theme }) => theme.fontWeights.medium};
  color: ${({ theme }) => theme.colors.text.primary};
  padding-right: 3rem;

  em {
    font-style: italic;
    font-weight: ${({ theme }) => theme.fontWeights.bold};
  }
`

export function PhotoPreview({ photo, query, onClose }: PhotoPreviewProps) {
  const shouldReduceMotion = useReducedMotion()
  const closeButtonRef = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    closeButtonRef.current?.focus()
  }, [])

  return (
    <Panel aria-label="Full size photo preview">
      <CloseButton
        ref={closeButtonRef}
        type="button"
        onClick={onClose}
        aria-label="Close full size view"
        whileHover={shouldReduceMotion ? undefined : { scale: 1.05 }}
        whileTap={shouldReduceMotion ? undefined : { scale: 0.95 }}
      >
        ×
      </CloseButton>
      <Figure>
        <ImageWrapper>
          <AnimatePresence mode="wait">
            <FullImage
              key={photo.id}
              src={photo.url}
              alt={photo.title}
              initial={shouldReduceMotion ? false : { opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={shouldReduceMotion ? undefined : { opacity: 0 }}
              transition={
                shouldReduceMotion ? { duration: 0 } : imageCrossfadeTransition
              }
            />
          </AnimatePresence>
        </ImageWrapper>
        <Title
          key={`title-${photo.id}`}
          initial={shouldReduceMotion ? false : { opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          transition={
            shouldReduceMotion ? { duration: 0 } : imageCrossfadeTransition
          }
        >
          <HighlightedTitle title={photo.title} query={query} />
        </Title>
      </Figure>
    </Panel>
  )
}
