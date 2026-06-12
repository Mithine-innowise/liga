import { screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it, vi } from 'vitest'
import { renderWithTheme } from '../test/renderWithTheme'
import { PhotoSplitView } from './PhotoSplitView'

const photos = [
  {
    albumId: 1,
    id: 1,
    title: 'first photo',
    url: 'https://example.com/1-full',
    thumbnailUrl: 'https://example.com/thumb/1',
  },
  {
    albumId: 1,
    id: 2,
    title: 'second photo',
    url: 'https://example.com/2-full',
    thumbnailUrl: 'https://example.com/thumb/2',
  },
]

describe('PhotoSplitView', () => {
  it('calls onClose when the close button is clicked', async () => {
    const onClose = vi.fn()
    const user = userEvent.setup()

    renderWithTheme(
      <PhotoSplitView
        selectedPhoto={photos[0]}
        photos={photos}
        query=""
        onSelectPhoto={vi.fn()}
        onClose={onClose}
      />,
    )

    await user.click(screen.getByRole('button', { name: /close full size view/i }))

    expect(onClose).toHaveBeenCalledOnce()
  })

  it('calls onSelectPhoto when a thumbnail is clicked', async () => {
    const onSelectPhoto = vi.fn()
    const user = userEvent.setup()

    renderWithTheme(
      <PhotoSplitView
        selectedPhoto={photos[0]}
        photos={photos}
        query=""
        onSelectPhoto={onSelectPhoto}
        onClose={vi.fn()}
      />,
    )

    await user.click(
      screen.getByRole('button', { name: /view thumbnail for second photo/i }),
    )

    expect(onSelectPhoto).toHaveBeenCalledWith(photos[1])
  })
})
