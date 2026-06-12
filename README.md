# Photo Album - Siaka League Challenge

A responsive, accessible photo album built with React, TypeScript, and styled-components for the League front-end coding challenge.

## Prerequisites

- Node.js 20+
- npm 10+

## Setup

```bash
npm install
```

## Development

```bash
npm run dev
```

Open the URL shown in the terminal (typically `http://localhost:5173`).

## Build

```bash
npm run build
```

## Preview production build

```bash
npm run preview
```

## Tests

```bash
npm test
```

## Features

- Fetches album photos from JSONPlaceholder with server-side pagination (`_page` / `_limit`)
- Displays thumbnail, title, and full-size view for each photo
- Split-view layout: large image on the left, scrollable thumbnails on the right
- Close button and Escape key return to the default gallery grid
- Search automatically closes the split-view and shows filtered results
- Framer Motion animations for gallery/split-view transitions, image crossfades, and staggered card entry
- Respects `prefers-reduced-motion` for accessibility
- Search filters titles by matching whole words
- Matching words are italicized in results (entire word, not partial substring styling)
- Responsive grid layout
- Keyboard-accessible search and links
- Live region announces result counts for screen readers

## Assumptions

- Search queries contain alphabetical characters only; non-letter input is stripped automatically.
- Search is case-insensitive.
- An empty search shows all photos.
- A photo is included in results when at least one word in its title contains the search term as a substring.
- Highlighting applies to every word that contains the search term, not only exact matches.
- Word boundaries are defined by whitespace, so `"fun"` does not match `"fu n"`.
- Photos are paginated 12 per page via `https://jsonplaceholder.typicode.com/photos?albumId=1&_page=&_limit=`.
- Search loads the full album once and filters client-side across all titles.
- JSONPlaceholder image URLs are replaced with Picsum URLs because `via.placeholder.com` is unreliable.
- Split-view shows all album photos in the thumbnail rail when browsing; search results when filtering.
- On mobile, the split-view stacks vertically with a horizontal thumbnail strip.

## Architecture

- `PhotoAlbum` orchestrates layout only; data logic lives in `usePhotoAlbum`
- `useAsyncPhotos` handles fetch, abort, retry, and loading state
- `photoValidation.ts` validates API responses at runtime
- `config/photos.ts` centralizes page size, album id, and API URLs
- `styles/theme.ts` provides design tokens via styled-components `ThemeProvider`
- `PhotoGridSkeleton` keeps header and search visible during loads

## Trade-offs (4-hour scope)

- Search triggers a one-time fetch of all album photos for full-title filtering.
- No debouncing on search input because filtering is instantaneous for this dataset.
- Custom hooks instead of React Query to keep dependencies light.
- Framer Motion adds a small bundle cost in exchange for polished transitions.
- Minimal visual design focused on clarity, accessibility, and responsive layout.
- Component tests mock `fetch` rather than using a full MSW setup to keep tooling light.

## Production-ready additions (given more time)

- React Query (or similar) for caching, retries, and background refresh
- Error boundaries and richer empty/loading skeleton states
- Image lazy-loading fallbacks and offline handling
- End-to-end tests with Playwright
- Debounced search and server-side filtering for larger datasets
- Internationalization and theme support
- CI pipeline (lint, test, build) and deployment documentation
