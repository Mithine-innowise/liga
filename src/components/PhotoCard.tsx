import { motion, useReducedMotion } from 'framer-motion'
import styled from 'styled-components'
import type { Photo } from '../types/photo'
import { fadeUpTransition, staggerDelay } from '../utils/motionConfig'
import { HighlightedTitle } from './HighlightedTitle'

type PhotoCardProps = {
  photo: Photo
  query: string
  index: number
  onViewFullSize: (photo: Photo) => void
}

const Card = styled(motion.article)`
  display: flex;
  flex-direction: column;
  background: ${({ theme }) => theme.colors.background.surface};
  border: 1px solid ${({ theme }) => theme.colors.border.default};
  border-radius: ${({ theme }) => theme.radii.lg};
  overflow: hidden;
  box-shadow: ${({ theme }) => theme.colors.shadow.card};

  &:focus-within {
    outline: ${({ theme }) => theme.focus.ringWidth} solid
      ${({ theme }) => theme.colors.brand.primary};
    outline-offset: ${({ theme }) => theme.focus.ringOffset};
  }
`

const Figure = styled.figure`
  margin: 0;
`

const ThumbnailWrapper = styled.div`
  display: block;
  width: 100%;
  aspect-ratio: 4 / 3;
  background: ${({ theme }) => theme.colors.background.image};
`

const Thumbnail = styled.img`
  width: 100%;
  height: 100%;
  object-fit: cover;
  display: block;
`

const Caption = styled.figcaption`
  padding: ${({ theme }) => theme.spacing.lg};
  display: flex;
  flex-direction: column;
  gap: ${({ theme }) => theme.spacing.md};
`

const Title = styled.h2`
  margin: 0;
  font-size: ${({ theme }) => theme.fontSizes.md};
  line-height: 1.5;
  font-weight: ${({ theme }) => theme.fontWeights.medium};
  color: ${({ theme }) => theme.colors.text.primary};

  em {
    font-style: italic;
    font-weight: ${({ theme }) => theme.fontWeights.bold};
  }
`

const FullSizeButton = styled.button`
  align-self: flex-start;
  padding: 0;
  font-size: ${({ theme }) => theme.fontSizes.xs};
  font-weight: ${({ theme }) => theme.fontWeights.semibold};
  color: ${({ theme }) => theme.colors.brand.primary};
  background: none;
  border: none;
  cursor: pointer;

  &:hover {
    text-decoration: underline;
  }

  &:focus-visible {
    outline: ${({ theme }) => theme.focus.ringWidth} solid
      ${({ theme }) => theme.colors.brand.primary};
    outline-offset: ${({ theme }) => theme.focus.ringOffset};
    border-radius: ${({ theme }) => theme.radii.sm};
  }
`

export function PhotoCard({
  photo,
  query,
  index,
  onViewFullSize,
}: PhotoCardProps) {
  const shouldReduceMotion = useReducedMotion()

  return (
    <Card
      initial={shouldReduceMotion ? false : { opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{
        ...fadeUpTransition,
        delay: staggerDelay(index, Boolean(shouldReduceMotion)),
      }}
      whileHover={
        shouldReduceMotion
          ? undefined
          : {
              y: -4,
              boxShadow: '0 8px 24px rgba(0, 0, 0, 0.12)',
            }
      }
    >
      <Figure>
        <ThumbnailWrapper>
          <Thumbnail
            src={photo.thumbnailUrl}
            alt=""
            loading="lazy"
          />
        </ThumbnailWrapper>
        <Caption>
          <Title>
            <HighlightedTitle title={photo.title} query={query} />
          </Title>
          <FullSizeButton
            type="button"
            data-photo-focus-id={photo.id}
            aria-label={`View full size image for ${photo.title}`}
            onClick={() => onViewFullSize(photo)}
          >
            View full size
          </FullSizeButton>
        </Caption>
      </Figure>
    </Card>
  )
}
