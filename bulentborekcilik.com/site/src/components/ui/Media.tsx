import type { Media as MediaDoc } from '@/payload-types'
import type { ComponentPropsWithoutRef } from 'react'

/**
 * Port of x-ui.media (resources/views/components/ui/media/*.blade.php): one component for every
 * image and video on the site, printing the same markup the Blade one did so lazysizes, the CSS
 * fade-in and the legacy scripts keep working.
 *
 * - images below the fold: transparent placeholder + data-src/data-srcset + .lazyload
 * - `loading="eager"`: a plain <img src srcset>
 * - videos: <video autoplay muted loop playsinline>, lazily via data-src when loading="lazy"
 * - nothing chosen: the site's default picture (Settings > Genel > Varsayılan Görsel),
 *   unless `fallback={false}`
 */

export type MediaValue = MediaDoc | number | string | null | undefined

const LOW_SRC = 'data:image/svg+xml,%3Csvg xmlns=%22http://www.w3.org/2000/svg%22 viewBox=%220 0 1 1%22%3E%3C/svg%3E'

export const isMediaDoc = (m: MediaValue): m is MediaDoc => Boolean(m && typeof m === 'object' && 'url' in m)
export const isVideo = (m: MediaValue) => isMediaDoc(m) && Boolean(m.mimeType?.startsWith('video/'))
export const mediaUrl = (m: MediaValue): string | null => (isMediaDoc(m) ? (m.url ?? null) : null)

/** A video's poster (Medya > Kapak Görseli), the 1920 copy when there is one. */
export function posterUrl(m: MediaValue): string | undefined {
  const poster = isMediaDoc(m) ? m.poster : null
  if (!poster || typeof poster !== 'object') return undefined
  return poster.sizes?.wide?.url ?? poster.url ?? undefined
}

export function mediaSrcset(m: MediaValue): string | null {
  if (!isMediaDoc(m) || isVideo(m)) return null
  const entries = Object.values(m.sizes ?? {})
    .filter((s): s is { url: string; width: number } => Boolean(s?.url && s.width))
    .map((s) => `${s.url} ${s.width}w`)
  if (m.url && m.width) entries.push(`${m.url} ${m.width}w`)
  return entries.length ? entries.join(', ') : null
}

type Props = Omit<ComponentPropsWithoutRef<'img'>, 'src' | 'srcSet'> & {
  media: MediaValue
  /** The default picture to draw when `media` is empty (Settings > Genel > Varsayılan Görsel). */
  fallbackMedia?: MediaValue
  fallback?: boolean
  autoPlay?: boolean
  muted?: boolean
  loop?: boolean
  playsInline?: boolean
  controls?: boolean
  preload?: string
  poster?: string
}

export function Media({
  media,
  fallbackMedia,
  fallback = true,
  alt,
  loading,
  className,
  autoPlay = true,
  muted = true,
  loop = true,
  playsInline = true,
  controls = false,
  preload = 'metadata',
  poster,
  ...rest
}: Props) {
  if (!isMediaDoc(media)) {
    if (!fallback) return null
    const url = mediaUrl(fallbackMedia) ?? '/assets/image/default.webp'
    return <img src={url} alt={alt ?? ''} className={className} loading={loading} {...rest} />
  }

  if (isVideo(media)) {
    const lazy = loading === 'lazy'
    const { width: _w, height: _h, sizes: _s, ...videoRest } = rest as any
    return (
      <video
        {...videoRest}
        className={[className, lazy ? 'lazyload' : ''].filter(Boolean).join(' ') || undefined}
        {...(lazy ? { 'data-src': media.url } : { src: media.url ?? undefined })}
        preload={preload}
        poster={poster ?? posterUrl(media)}
        autoPlay={autoPlay}
        muted={muted}
        loop={loop}
        playsInline={playsInline}
        controls={controls}
      />
    )
  }

  const srcSet = mediaSrcset(media)
  const resolvedLoading = loading ?? 'lazy'
  const lazy = resolvedLoading === 'lazy' && Boolean(srcSet)
  const common = {
    alt: alt ?? media.alt ?? '',
    width: media.width ?? undefined,
    height: media.height ?? undefined,
    ...rest,
  }

  if (lazy) {
    return (
      <img
        {...common}
        className={[className, 'lazyload'].filter(Boolean).join(' ')}
        src={LOW_SRC}
        data-src={media.url ?? undefined}
        data-srcset={srcSet ?? undefined}
        data-sizes="auto"
      />
    )
  }
  return <img {...common} className={className} src={media.url ?? undefined} srcSet={srcSet ?? undefined} loading={resolvedLoading} />
}
