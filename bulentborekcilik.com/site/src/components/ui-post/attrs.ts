/**
 * Attributes React's JSX types do not know (Alpine's `x-on:click`, the animation script's `reveal`,
 * DearFlip's `source`/`webgl`...), passed through untouched: spread the result onto the element.
 * A namespaced name like `x-on:click` cannot be written as a JSX attribute, so it goes through here.
 */
export const attrs = (values: Record<string, string | undefined>): object => values
