import styled from 'styled-components'
import { sanitizeSearchQuery } from '../utils/searchPhotos'

type SearchBarProps = {
  value: string
  onChange: (value: string) => void
}

const SearchForm = styled.form`
  margin-bottom: ${({ theme }) => theme.spacing['2xl']};
`

const Label = styled.label`
  display: block;
  font-size: ${({ theme }) => theme.fontSizes.md};
  font-weight: ${({ theme }) => theme.fontWeights.semibold};
  margin-bottom: ${({ theme }) => theme.spacing.sm};
  color: ${({ theme }) => theme.colors.text.primary};
`

const Input = styled.input`
  width: 100%;
  max-width: ${({ theme }) => theme.layout.searchMaxWidth};
  padding: ${({ theme }) => theme.spacing.md} ${({ theme }) => theme.spacing.lg};
  font-size: ${({ theme }) => theme.fontSizes.md};
  border: 2px solid ${({ theme }) => theme.colors.border.input};
  border-radius: ${({ theme }) => theme.radii.md};
  background: ${({ theme }) => theme.colors.background.surface};
  color: ${({ theme }) => theme.colors.text.primary};

  &:focus {
    outline: ${({ theme }) => theme.focus.ringWidth} solid
      ${({ theme }) => theme.colors.brand.primary};
    outline-offset: ${({ theme }) => theme.focus.ringOffset};
    border-color: ${({ theme }) => theme.colors.brand.primary};
  }
`

export function SearchBar({ value, onChange }: SearchBarProps) {
  return (
    <SearchForm
      role="search"
      onSubmit={(event) => event.preventDefault()}
    >
      <Label htmlFor="photo-search">Search photo titles</Label>
      <Input
        id="photo-search"
        type="search"
        value={value}
        placeholder="Search by word..."
        autoComplete="off"
        onChange={(event) => onChange(sanitizeSearchQuery(event.target.value))}
      />
    </SearchForm>
  )
}
