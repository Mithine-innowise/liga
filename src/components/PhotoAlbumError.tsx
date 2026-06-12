import styled from 'styled-components'

type PhotoAlbumErrorProps = {
  message: string
  onRetry: () => void
}

const Banner = styled.div`
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: ${({ theme }) => theme.spacing.lg};
  margin-bottom: ${({ theme }) => theme.spacing.xl};
  padding: ${({ theme }) => theme.spacing.lg} ${({ theme }) => theme.spacing.xl};
  color: ${({ theme }) => theme.colors.error.text};
  background: ${({ theme }) => theme.colors.error.background};
  border: 1px solid ${({ theme }) => theme.colors.error.border};
  border-radius: ${({ theme }) => theme.radii.md};
`

const Message = styled.p`
  margin: 0;
`

const RetryButton = styled.button`
  padding: ${({ theme }) => theme.spacing.md} ${({ theme }) => theme.spacing.lg};
  font-size: ${({ theme }) => theme.fontSizes.sm};
  font-weight: ${({ theme }) => theme.fontWeights.semibold};
  color: ${({ theme }) => theme.colors.error.text};
  background: ${({ theme }) => theme.colors.background.surface};
  border: 1px solid ${({ theme }) => theme.colors.error.border};
  border-radius: ${({ theme }) => theme.radii.md};
  cursor: pointer;

  &:focus-visible {
    outline: ${({ theme }) => theme.focus.ringWidth} solid
      ${({ theme }) => theme.colors.brand.primary};
    outline-offset: ${({ theme }) => theme.focus.ringOffset};
  }
`

export function PhotoAlbumError({ message, onRetry }: PhotoAlbumErrorProps) {
  return (
    <Banner role="alert">
      <Message>{message}</Message>
      <RetryButton type="button" onClick={onRetry}>
        Try again
      </RetryButton>
    </Banner>
  )
}
