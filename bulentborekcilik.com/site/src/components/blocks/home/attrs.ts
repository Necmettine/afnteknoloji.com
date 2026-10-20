/**
 * `reveal="bottom"`: the legacy animation reads it beside `data-animate`. React prints unknown
 * lowercase attributes as they are, but TypeScript only lets hyphenated ones through, so it is spread.
 */
export const REVEAL_BOTTOM = { reveal: 'bottom' } as object
