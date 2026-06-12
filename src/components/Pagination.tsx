import styled from 'styled-components'

type PaginationProps = {
  page: number
  totalPages: number
  onPageChange: (page: number) => void
  isLoading?: boolean
}

const Nav = styled.nav`
  display: flex;
  align-items: center;
  justify-content: center;
  gap: ${({ theme }) => theme.spacing.lg};
  margin-top: ${({ theme }) => theme.spacing['2xl']};
`

const Button = styled.button`
  padding: 0.625rem 1.25rem;
  font-size: ${({ theme }) => theme.fontSizes.sm};
  font-weight: ${({ theme }) => theme.fontWeights.semibold};
  color: ${({ theme }) => theme.colors.text.primary};
  background: ${({ theme }) => theme.colors.background.surface};
  border: 2px solid ${({ theme }) => theme.colors.border.input};
  border-radius: ${({ theme }) => theme.radii.md};
  cursor: pointer;

  &:hover:not(:disabled) {
    border-color: ${({ theme }) => theme.colors.brand.primary};
    color: ${({ theme }) => theme.colors.brand.primary};
  }

  &:focus-visible {
    outline: ${({ theme }) => theme.focus.ringWidth} solid
      ${({ theme }) => theme.colors.brand.primary};
    outline-offset: ${({ theme }) => theme.focus.ringOffset};
  }

  &:disabled {
    opacity: 0.5;
    cursor: not-allowed;
  }
`

const Status = styled.span`
  font-size: ${({ theme }) => theme.fontSizes.sm};
  color: ${({ theme }) => theme.colors.text.status};
  min-width: 8rem;
  text-align: center;
`

export function Pagination({
  page,
  totalPages,
  onPageChange,
  isLoading = false,
}: PaginationProps) {
  return (
    <Nav aria-label="Photo pagination">
      <Button
        type="button"
        onClick={() => onPageChange(page - 1)}
        disabled={page <= 1 || isLoading}
        aria-label="Go to previous page"
      >
        Previous
      </Button>
      <Status aria-live="polite">
        Page {page} of {totalPages}
      </Status>
      <Button
        type="button"
        onClick={() => onPageChange(page + 1)}
        disabled={page >= totalPages || isLoading}
        aria-label="Go to next page"
      >
        Next
      </Button>
    </Nav>
  )
}
