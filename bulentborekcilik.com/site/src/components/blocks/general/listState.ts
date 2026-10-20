import { useEffect, useRef, useState } from 'react'

/**
 * Livewire's `#[Url(as: ..., except: ...)]` for the client lists: each key starts from its default
 * on the server render, picks up the address bar's value after hydration, and is written back
 * with history.replaceState (the default value is left out of the URL, as `except` did).
 */
export function useUrlState<K extends string>(defaults: Record<K, string>) {
  const [state, setState] = useState(defaults)
  const ready = useRef(false)

  useEffect(() => {
    const params = new URLSearchParams(window.location.search)
    const fromUrl = { ...defaults }
    for (const key of Object.keys(defaults) as K[]) {
      const v = params.get(key)
      if (v !== null) fromUrl[key] = v
    }
    setState(fromUrl)
    ready.current = true
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  useEffect(() => {
    if (!ready.current) return
    const url = new URL(window.location.href)
    for (const key of Object.keys(defaults) as K[]) {
      if (state[key] === defaults[key]) url.searchParams.delete(key)
      else url.searchParams.set(key, state[key])
    }
    window.history.replaceState(window.history.state, '', url.toString())
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [state])

  const set = (key: K, value: string) => setState((s) => ({ ...s, [key]: value }))
  return [state, set] as const
}

/** wire:model.live.debounce.400ms: the input shows what is typed, the list follows 400ms later. */
export function useDebounced(value: string, onSettle: (v: string) => void, delay = 400) {
  const first = useRef(true)
  useEffect(() => {
    if (first.current) {
      first.current = false
      return
    }
    const id = setTimeout(() => onSettle(value), delay)
    return () => clearTimeout(id)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [value])
}

/** The title search of the old `search($term, ['title'])` scope: a case-insensitive substring. */
export const matches = (title: string, term: string, locale: string) =>
  !term.trim() || title.toLocaleLowerCase(locale).includes(term.trim().toLocaleLowerCase(locale))
