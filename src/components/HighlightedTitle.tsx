import { getTitleSegments } from '../utils/searchPhotos'

type HighlightedTitleProps = {
  title: string
  query: string
}

export function HighlightedTitle({ title, query }: HighlightedTitleProps) {
  const segments = getTitleSegments(title, query)

  return (
    <>
      {segments.map((segment, index) =>
        segment.highlight ? (
          <em key={`${segment.text}-${index}`}>{segment.text}</em>
        ) : (
          <span key={`${segment.text}-${index}`}>{segment.text}</span>
        ),
      )}
    </>
  )
}
