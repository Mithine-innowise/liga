import { motion, useReducedMotion } from 'framer-motion'
import { useEffect, useRef } from 'react'
import styled from 'styled-components'
import type { Photo } from '../types/photo'

type PhotoThumbnailItemProps = {
  photo: Photo
  isSelected: boolean
  onSelect: (photo: Photo) => void
}

const ThumbnailButton = styled(motion.button)<{ $isSelected: boolean }>`
  flex-shrink: 0;
  display: block;
  width: 100%;
  padding: 0;
  border: 2px solid
    ${({ $isSelected, theme }) =>
      $isSelected ? theme.colors.brand.primary : theme.colors.border.default};
  border-radius: ${({ theme }) => theme.radii.md};
  background: ${({ theme }) => theme.colors.background.image};
  cursor: pointer;
  overflow: hidden;
  aspect-ratio: 4 / 3;

  &:hover {
    border-color: ${({ theme }) => theme.colors.brand.primary};
  }

  &:focus-visible {
    outline: ${({ theme }) => theme.focus.ringWidth} solid
      ${({ theme }) => theme.colors.brand.primary};
    outline-offset: ${({ theme }) => theme.focus.ringOffset};
  }

  @media (max-width: ${({ theme }) => theme.breakpoints.tablet}) {
    width: 5.5rem;
  }
`

const ThumbnailImage = styled.img`
  width: 100%;
  height: 100%;
  object-fit: cover;
  display: block;
`

export function PhotoThumbnailItem({
  photo,
  isSelected,
  onSelect,
}: PhotoThumbnailItemProps) {
  const buttonRef = useRef<HTMLButtonElement>(null)
  const shouldReduceMotion = useReducedMotion()

  useEffect(() => {
    if (isSelected && buttonRef.current?.scrollIntoView) {
      buttonRef.current.scrollIntoView({
        behavior: 'smooth',
        block: 'nearest',
        inline: 'nearest',
      })
    }
  }, [isSelected])

  return (
    <ThumbnailButton
      ref={buttonRef}
      type="button"
      $isSelected={isSelected}
      aria-pressed={isSelected}
      aria-label={`View thumbnail for ${photo.title}`}
      aria-current={isSelected ? 'true' : undefined}
      onClick={() => onSelect(photo)}
      layout={!shouldReduceMotion}
      animate={
        shouldReduceMotion
          ? undefined
          : {
              scale: isSelected ? 1.03 : 1,
              boxShadow: isSelected
                ? '0 4px 12px rgba(79, 70, 229, 0.25)'
                : '0 0 0 rgba(0, 0, 0, 0)',
            }
      }
      transition={{ duration: 0.2, ease: 'easeOut' }}
      whileHover={shouldReduceMotion ? undefined : { scale: isSelected ? 1.03 : 1.02 }}
      whileTap={shouldReduceMotion ? undefined : { scale: 0.98 }}
    >
      <ThumbnailImage
        src={photo.thumbnailUrl}
        alt={`Thumbnail for ${photo.title}`}
        loading="lazy"
      />
    </ThumbnailButton>
  )
}
