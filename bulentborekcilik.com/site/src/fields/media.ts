import type { UploadField, Where } from 'payload'

import { MEDIA } from './relations'

/** The MIME families a Filament `MediaPicker::acceptedFileTypes([...])` allowed. */
export type MediaKind = 'image' | 'video' | 'pdf'

const kindFilter: Record<MediaKind, Where> = {
  image: { mimeType: { contains: 'image/' } },
  video: { mimeType: { contains: 'video/' } },
  pdf: { mimeType: { equals: 'application/pdf' } },
}

type MediaOptions = {
  name: string
  label: string
  /** Accepted kinds; omit to allow anything (MediaPicker without acceptedFileTypes). */
  accept?: MediaKind[]
  /** `MediaPicker::multiple()` */
  hasMany?: boolean
  required?: boolean
  description?: string
}

/**
 * The media-library `MediaPicker`. Filament stores `"media-library-item:<id>"` (or a list of them
 * when multiple); here it is an upload relation to `media` with the same field name, so the
 * migration only swaps each reference for the Payload media id.
 */
export const mediaField = ({ name, label, accept, hasMany, required, description }: MediaOptions): UploadField => {
  const filters = (accept ?? []).map((kind) => kindFilter[kind])

  const field = {
    name,
    label,
    type: 'upload',
    relationTo: MEDIA,
    required,
    filterOptions: filters.length === 0 ? undefined : filters.length === 1 ? filters[0] : { or: filters },
    admin: description ? { description } : undefined,
  } as const

  return hasMany ? { ...field, hasMany: true } : field
}
