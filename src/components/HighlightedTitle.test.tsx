import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { HighlightedTitle } from './HighlightedTitle'

describe('HighlightedTitle', () => {
  it('renders emphasized words for matching query terms', () => {
    render(<HighlightedTitle title="refunds are not a fun time" query="fun" />)

    const emphasized = screen.getAllByText((_, element) => element?.tagName === 'EM')
    expect(emphasized).toHaveLength(2)
    expect(emphasized[0]).toHaveTextContent('refunds')
    expect(emphasized[1]).toHaveTextContent('fun')
  })
})
