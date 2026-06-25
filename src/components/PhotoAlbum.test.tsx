import { screen, waitFor, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { afterEach, describe, expect, it, vi } from 'vitest'
import { getPhotosUrl } from '../api/photos'
import { getAllAlbumPhotosUrl } from '../config/photos'
import { renderWithTheme } from '../test/renderWithTheme'
import { PhotoAlbum } from './PhotoAlbum'

const mockPhotos = [
  {
    albumId: 1,
    id: 1,
    title: 'accusamus beatae ad facilis',
    url: 'https://example.com/1-full',
    thumbnailUrl: 'https://example.com/thumb/1',
  },
  {
    albumId: 1,
    id: 2,
    title: 'refunds are not a fun time',
    url: 'https://example.com/2-full',
    thumbnailUrl: 'https://example.com/thumb/2',
  },
]

function paginatedResponse(photos: unknown[], totalCount: number) {
  return {
    ok: true,
    headers: new Headers({ 'X-Total-Count': String(totalCount) }),
    json: async () => photos,
  } as Response
}

function mockFetch() {
  return vi.spyOn(globalThis, 'fetch').mockImplementation(async (input) => {
    const url = String(input)

    if (url === getPhotosUrl(1, 12)) {
      return paginatedResponse(mockPhotos, 2)
    }

    if (url === getAllAlbumPhotosUrl()) {
      return {
        ok: true,
        json: async () => mockPhotos,
      } as Response
    }

    return {
      ok: false,
      status: 404,
    } as Response
  })
}

afterEach(() => {
  vi.restoreAllMocks()
})

describe('PhotoAlbum', () => {
  it('renders photos after loading', async () => {
    mockFetch()
    renderWithTheme(<PhotoAlbum />)

    expect(screen.getByText('Loading photos...')).toBeInTheDocument()

    await waitFor(() => {
      expect(screen.getByText(/Showing page 1 of/i)).toBeInTheDocument()
    })

    expect(
      screen.getByRole('heading', { name: /accusamus beatae ad facilis/i }),
    ).toBeInTheDocument()
    expect(
      screen.getByRole('heading', { name: /refunds are not a fun time/i }),
    ).toBeInTheDocument()
  })

  it('shows skeleton while loading and keeps search visible', async () => {
    vi.spyOn(globalThis, 'fetch').mockImplementation(
      () =>
        new Promise(() => {
          /* never resolves */
        }),
    )

    renderWithTheme(<PhotoAlbum />)

    expect(screen.getByLabelText(/search photo titles/i)).toBeInTheDocument()
    expect(screen.getByLabelText(/loading photos/i)).toBeInTheDocument()
  })

  it('filters photos and highlights matching words', async () => {
    mockFetch()
    const user = userEvent.setup()
    renderWithTheme(<PhotoAlbum />)

    await waitFor(() => {
      expect(screen.getByText(/Showing page 1 of/i)).toBeInTheDocument()
    })

    await user.type(screen.getByLabelText(/search photo titles/i), 'fun')

    await waitFor(() => {
      expect(screen.getByText(/1 photo match "fun"/i)).toBeInTheDocument()
    })

    expect(screen.getByText('refunds')).toBeInTheDocument()
    expect(screen.getByText('fun')).toBeInTheDocument()
    expect(screen.queryByText('accusamus')).not.toBeInTheDocument()
    expect(document.querySelectorAll('em')).toHaveLength(2)
  })

  it('shows an error with retry when the API request fails', async () => {
    vi.spyOn(globalThis, 'fetch').mockResolvedValue({
      ok: false,
      status: 500,
    } as Response)

    renderWithTheme(<PhotoAlbum />)

    await waitFor(() => {
      expect(screen.getByRole('alert')).toHaveTextContent('Failed to load photos (500)')
    })
    expect(screen.getByRole('button', { name: /try again/i })).toBeInTheDocument()
  })

  it('opens split view when View full size is clicked', async () => {
    mockFetch()
    const user = userEvent.setup()
    renderWithTheme(<PhotoAlbum />)

    await waitFor(() => {
      expect(screen.getByText(/Showing page 1 of/i)).toBeInTheDocument()
    })

    await user.click(
      screen.getAllByRole('button', { name: /view full size/i })[0],
    )

    expect(
      screen.getByRole('region', { name: /full size photo preview/i }),
    ).toBeInTheDocument()
    const preview = screen.getByRole('region', { name: /full size photo preview/i })
    expect(within(preview).getByRole('img', { name: /^accusamus beatae ad facilis$/i })).toHaveAttribute(
      'src',
      'https://picsum.photos/seed/album-1/600/400',
    )
    expect(screen.queryByLabelText(/photo results/i)).not.toBeInTheDocument()
  })

  it('closes split view when the close button is clicked', async () => {
    mockFetch()
    const user = userEvent.setup()
    renderWithTheme(<PhotoAlbum />)

    await waitFor(() => {
      expect(screen.getByText(/Showing page 1 of/i)).toBeInTheDocument()
    })

    await user.click(
      screen.getAllByRole('button', {
        name: /view full size image for accusamus/i,
      })[0],
    )
    await user.click(
      screen.getByRole('button', { name: /close full size view/i }),
    )

    expect(screen.getByLabelText(/photo results/i)).toBeInTheDocument()

    await waitFor(() => {
      expect(
        screen.getByRole('button', {
          name: /view full size image for accusamus/i,
        }),
      ).toHaveFocus()
    })
  })

  it('closes split view when a new search is performed', async () => {
    mockFetch()
    const user = userEvent.setup()
    renderWithTheme(<PhotoAlbum />)

    await waitFor(() => {
      expect(screen.getByText(/Showing page 1 of/i)).toBeInTheDocument()
    })

    await user.click(
      screen.getAllByRole('button', { name: /view full size/i })[0],
    )
    expect(
      screen.getByRole('region', { name: /full size photo preview/i }),
    ).toBeInTheDocument()

    await user.type(screen.getByLabelText(/search photo titles/i), 'fun')

    await waitFor(() => {
      expect(screen.getByLabelText(/photo results/i)).toBeInTheDocument()
    })
    expect(
      screen.queryByRole('region', { name: /full size photo preview/i }),
    ).not.toBeInTheDocument()
  })

  it('loads the next page of photos when Next is clicked', async () => {
    const makePhotos = (start: number, count: number) =>
      Array.from({ length: count }, (_, index) => {
        const id = start + index
        return {
          albumId: 1,
          id,
          title: `photo number ${id}`,
          url: `https://example.com/${id}-full`,
          thumbnailUrl: `https://example.com/thumb/${id}`,
        }
      })

    const pageOnePhotos = makePhotos(1, 12)
    const pageTwoPhotos = makePhotos(13, 12)

    vi.spyOn(globalThis, 'fetch').mockImplementation(async (input) => {
      const url = String(input)

      if (url === getPhotosUrl(1, 12)) {
        return paginatedResponse(pageOnePhotos, 24) as Response
      }

      if (url === getPhotosUrl(2, 12)) {
        return paginatedResponse(pageTwoPhotos, 24) as Response
      }

      return { ok: false, status: 404 } as Response
    })

    const user = userEvent.setup()
    renderWithTheme(<PhotoAlbum />)

    await waitFor(() => {
      expect(
        screen.getByRole('heading', { name: /^photo number 1$/i }),
      ).toBeInTheDocument()
    })

    await user.click(screen.getByRole('button', { name: /go to next page/i }))

    await waitFor(() => {
      expect(
        screen.getByRole('heading', { name: /^photo number 13$/i }),
      ).toBeInTheDocument()
    })

    expect(
      screen.queryByRole('heading', { name: /^photo number 1$/i }),
    ).not.toBeInTheDocument()
  })

  it('updates the large image when a thumbnail is clicked in split view', async () => {
    mockFetch()
    const user = userEvent.setup()
    renderWithTheme(<PhotoAlbum />)

    await waitFor(() => {
      expect(screen.getByText(/Showing page 1 of/i)).toBeInTheDocument()
    })

    await user.click(
      screen.getAllByRole('button', { name: /view full size/i })[0],
    )

    await waitFor(() => {
      expect(screen.getByLabelText(/photo thumbnails/i)).toBeInTheDocument()
    })

    const thumbnailRail = screen.getByLabelText(/photo thumbnails/i)
    await user.click(
      within(thumbnailRail).getByRole('button', {
        name: /view thumbnail for refunds are not a fun time/i,
      }),
    )

    const preview = screen.getByRole('region', { name: /full size photo preview/i })
    expect(within(preview).getByRole('img', { name: /^refunds are not a fun time$/i })).toHaveAttribute(
      'src',
      'https://picsum.photos/seed/album-2/600/400',
    )
  })

  it('does not show pagination when search results fit on one page', async () => {
    const allAlbumPhotos = Array.from({ length: 25 }, (_, index) => {
      const id = index + 1
      return {
        albumId: 1,
        id,
        title: id <= 3 ? `match photo number ${id}` : `other photo number ${id}`,
        url: `https://example.com/${id}-full`,
        thumbnailUrl: `https://example.com/thumb/${id}`,
      }
    })

    vi.spyOn(globalThis, 'fetch').mockImplementation(async (input) => {
      const url = String(input)

      if (url === getPhotosUrl(1, 12)) {
        return paginatedResponse(allAlbumPhotos.slice(0, 12), 25) as Response
      }

      if (url === getAllAlbumPhotosUrl()) {
        return {
          ok: true,
          json: async () => allAlbumPhotos,
        } as Response
      }

      return { ok: false, status: 404 } as Response
    })

    const user = userEvent.setup()
    renderWithTheme(<PhotoAlbum />)

    await waitFor(() => {
      expect(screen.getByText(/Showing page 1 of/i)).toBeInTheDocument()
    })

    await user.type(screen.getByLabelText(/search photo titles/i), 'match')

    await waitFor(() => {
      expect(screen.getByText(/3 photos match "match"/i)).toBeInTheDocument()
    })

    expect(
      screen.queryByRole('button', { name: /go to next page/i }),
    ).not.toBeInTheDocument()
    expect(screen.queryByText(/No matching photos to display/i)).not.toBeInTheDocument()
  })

  it('fetches the full album only once across search and split view toggles', async () => {
    const fetchSpy = mockFetch()
    const user = userEvent.setup()
    renderWithTheme(<PhotoAlbum />)

    await waitFor(() => {
      expect(screen.getByText(/Showing page 1 of/i)).toBeInTheDocument()
    })

    await user.type(screen.getByLabelText(/search photo titles/i), 'fun')
    await waitFor(() => {
      expect(screen.getByText(/1 photo match "fun"/i)).toBeInTheDocument()
    })

    await user.clear(screen.getByLabelText(/search photo titles/i))
    await waitFor(() => {
      expect(screen.getByText(/Showing page 1 of/i)).toBeInTheDocument()
    })

    await user.type(screen.getByLabelText(/search photo titles/i), 'fun')
    await waitFor(() => {
      expect(screen.getByText(/1 photo match "fun"/i)).toBeInTheDocument()
    })

    await user.clear(screen.getByLabelText(/search photo titles/i))
    await waitFor(() => {
      expect(screen.getByText(/Showing page 1 of/i)).toBeInTheDocument()
    })

    await user.click(
      screen.getAllByRole('button', { name: /view full size/i })[0],
    )
    await waitFor(() => {
      expect(
        screen.getByRole('region', { name: /full size photo preview/i }),
      ).toBeInTheDocument()
    })

    await user.click(screen.getByRole('button', { name: /close full size view/i }))
    await waitFor(() => {
      expect(screen.getByLabelText(/photo results/i)).toBeInTheDocument()
    })

    await user.click(
      screen.getAllByRole('button', { name: /view full size/i })[0],
    )
    await waitFor(() => {
      expect(
        screen.getByRole('region', { name: /full size photo preview/i }),
      ).toBeInTheDocument()
    })

    const allAlbumFetches = fetchSpy.mock.calls.filter(
      ([input]) => String(input) === getAllAlbumPhotosUrl(),
    )
    expect(allAlbumFetches).toHaveLength(1)
  })
})
