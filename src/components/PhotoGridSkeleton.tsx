import styled, { keyframes } from 'styled-components'
import { PHOTO_CONFIG } from '../config/photos'

const shimmer = keyframes`
  0% {
    background-position: -200% 0;
  }
  100% {
    background-position: 200% 0;
  }
`

const Grid = styled.section`
  display: grid;
  grid-template-columns: repeat(
    auto-fill,
    minmax(${({ theme }) => theme.layout.gridMinColumn}, 1fr)
  );
  gap: ${({ theme }) => theme.spacing.xl};
`

const Card = styled.article`
  display: flex;
  flex-direction: column;
  background: ${({ theme }) => theme.colors.background.surface};
  border: 1px solid ${({ theme }) => theme.colors.border.default};
  border-radius: ${({ theme }) => theme.radii.lg};
  overflow: hidden;
`

const ShimmerBlock = styled.div<{ $height?: string }>`
  height: ${({ $height }) => $height ?? '100%'};
  background: linear-gradient(
    90deg,
    ${({ theme }) => theme.colors.background.skeleton} 25%,
    ${({ theme }) => theme.colors.background.skeletonShine} 50%,
    ${({ theme }) => theme.colors.background.skeleton} 75%
  );
  background-size: 200% 100%;
  animation: ${shimmer} 1.4s ease-in-out infinite;
`

const Thumbnail = styled(ShimmerBlock)`
  aspect-ratio: 4 / 3;
`

const Body = styled.div`
  padding: ${({ theme }) => theme.spacing.lg};
  display: flex;
  flex-direction: column;
  gap: ${({ theme }) => theme.spacing.md};
`

const Line = styled(ShimmerBlock)`
  border-radius: ${({ theme }) => theme.radii.sm};
`

type PhotoGridSkeletonProps = {
  count?: number
}

export function PhotoGridSkeleton({
  count = PHOTO_CONFIG.pageSize,
}: PhotoGridSkeletonProps) {
  return (
    <Grid aria-label="Loading photos" aria-busy="true">
      {Array.from({ length: count }, (_, index) => (
        <Card key={index} aria-hidden="true">
          <Thumbnail />
          <Body>
            <Line $height="1rem" />
            <Line $height="0.875rem" style={{ width: '40%' }} />
          </Body>
        </Card>
      ))}
    </Grid>
  )
}
