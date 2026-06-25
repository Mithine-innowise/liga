import { useCallback, useEffect, useRef, useState } from 'react'

type AsyncState<T> = {
  data: T | null
  isLoading: boolean
  error: string | null
}

type UseAsyncPhotosOptions<T> = {
  enabled: boolean
  fetcher: (signal: AbortSignal) => Promise<T>
  deps?: unknown[]
  refetchOnReenable?: boolean
}

export function useAsyncPhotos<T>({
  enabled,
  fetcher,
  deps = [],
  refetchOnReenable = true,
}: UseAsyncPhotosOptions<T>) {
  const [state, setState] = useState<AsyncState<T>>({
    data: null,
    isLoading: enabled,
    error: null,
  })
  const fetcherRef = useRef(fetcher)
  fetcherRef.current = fetcher
  const dataRef = useRef(state.data)
  dataRef.current = state.data

  const load = useCallback(
    (signal: AbortSignal) => {
      setState((current) => ({ ...current, isLoading: true, error: null }))

      return fetcherRef
        .current(signal)
        .then((data) => {
          if (!signal.aborted) {
            setState({ data, isLoading: false, error: null })
          }
        })
        .catch((error: unknown) => {
          if (signal.aborted) {
            return
          }

          setState({
            data: null,
            isLoading: false,
            error:
              error instanceof Error
                ? error.message
                : 'Something went wrong while loading photos.',
          })
        })
    },
    [],
  )

  const retry = useCallback(() => {
    if (!enabled) {
      return
    }

    const controller = new AbortController()
    load(controller.signal)

    return () => controller.abort()
  }, [enabled, load])

  useEffect(() => {
    if (!enabled) {
      setState((current) => ({ ...current, isLoading: false }))
      return
    }

    if (!refetchOnReenable && dataRef.current !== null) {
      return
    }

    const controller = new AbortController()
    load(controller.signal)

    return () => {
      controller.abort()
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [enabled, load, refetchOnReenable, ...deps])

  return {
    ...state,
    retry,
  }
}
