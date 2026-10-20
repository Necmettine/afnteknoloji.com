'use client'

import { useState } from 'react'

import { Media, type MediaValue } from '@/components/ui/Media'

import { LoadMore } from './LoadMore'
import { matches, useDebounced, useUrlState } from './listState'

const PER_PAGE = 6

const PILL_CLASS =
  'text-[12px] max-sm:w-auto max-sm:shrink-0 text-black/50 uppercase cursor-pointer font-bold px-30 max-lg:px-20 max-md:px-15 tracking-[-0.12px] h-52 max-md:h-46 md:hover:bg-primary [&.active]:bg-primary rounded-full md:hover:text-white [&.active]:text-white duration-500'

export type ListCertificate = {
  id: number
  title: string
  image: MediaValue
  imageUrl: string | null
  fileUrl: string | null
  categoryIds: number[]
}

/**
 * Port of resources/views/livewire/corporate/certificate-list.blade.php: the pills, search, cards
 * and "DAHA FAZLA". "Tümü" is the first pill and the default (the client asked for it).
 */
export function CertificateListClient({
  locale,
  certificates,
  categories,
  fallbackMedia,
  labels,
}: {
  locale: string
  certificates: ListCertificate[]
  categories: { id: number; slug: string; title: string }[]
  fallbackMedia: MediaValue
  labels: Record<'all' | 'search' | 'placeholder' | 'empty' | 'view' | 'download' | 'more', string>
}) {
  const [query, setQuery] = useUrlState({ category: '', q: '' })
  const [typed, setTyped] = useState<string | null>(null)
  const [perPage, setPerPage] = useState(PER_PAGE)
  const input = typed ?? query.q

  const update = (key: 'category' | 'q', value: string) => {
    setQuery(key, value)
    setPerPage(PER_PAGE)
  }
  useDebounced(input, (v) => update('q', v))

  const activeCategory = categories.find((c) => c.slug === query.category) ?? null
  const filtered = certificates
    .filter((c) => !activeCategory || c.categoryIds.includes(activeCategory.id))
    .filter((c) => matches(c.title, query.q, locale))
  const visible = filtered.slice(0, perPage)

  return (
    <div>
      <div className="wrapper flex-between gap-from-15 gap-to-30 max-md:flex-col max-md:w-full max-sm:block">
        {categories.length > 0 && (
          <div className="flex items-center max-sm:w-auto max-sm:shrink-0 max-sm:overflow-x-auto gap-5 bg-[#FDFBFA] rounded-full p-6">
            <button type="button" onClick={() => update('category', '')} className={`${PILL_CLASS}${!activeCategory ? ' active' : ''}`} aria-pressed={activeCategory ? 'false' : 'true'}>
              {labels.all}
            </button>
            {categories.map((category) => {
              const active = activeCategory?.id === category.id
              return (
                <button
                  key={category.id}
                  type="button"
                  onClick={() => update('category', category.slug)}
                  className={`${PILL_CLASS}${active ? ' active' : ''}`}
                  aria-pressed={active ? 'true' : 'false'}
                >
                  {category.title}
                </button>
              )
            })}
          </div>
        )}
        <div className="relative max-md:w-full max-sm:pt-15">
          <form onSubmit={(e) => e.preventDefault()} className="w-full" role="search">
            <div className="group relative w-full">
              <button
                type="submit"
                className="icon-search text-from-16 text-to-18 flex-center absolute top-1/2 right-10 z-20 -translate-y-1/2 bg-primary rounded-full cursor-pointer text-white p-10 duration-500 md:hover:rotate-45"
                aria-label={labels.search}
              ></button>
              <input
                type="search"
                value={input}
                onChange={(e) => setTyped(e.target.value)}
                aria-label={labels.placeholder}
                className="relative h-60 max-md:h-50 w-full 2xl:min-w-400 rounded-full border border-black/10 bg-white pl-20 pr-55 text-[16px] font-semibold text-black duration-500 placeholder:text-[16px] placeholder:text-black/50 focus:border-primary max-sm:h-50 lg:max-w-280 md:max-w-240 max-md:max-w-full md:hover:border-primary"
                placeholder={labels.placeholder}
              />
            </div>
          </form>
        </div>
      </div>

      {visible.length === 0 ? (
        <p className="py-from-20 py-to-45 text-center text-from-16 text-to-20 text-black/50">{labels.empty}</p>
      ) : (
        <div className="wrapper py-from-20 py-to-45 grid grid-cols-3 gap-from-12 gap-to-20 max-md:grid-cols-2 max-sm:grid-cols-1">
          {visible.map((certificate) => {
            const viewUrl = certificate.fileUrl || certificate.imageUrl
            // Three links to the same file, each in a Fancybox group of its own (one shared group
            // made Fancybox open the certificate as a three-slide gallery).
            const group = `certificate-${certificate.id}`
            return (
              <div
                key={certificate.id}
                className="group item flex flex-col items-start p-from-15 p-to-30 w-full gap-from-15 gap-to-45 relative before:absolute before:bottom-0 before:left-0 before:w-full before:h-[80%] before:bg-white before:rounded-[30px] max-sm:before:h-full max-lg:before:rounded-[20px] max-md:before:rounded-[15px] before:z-1"
              >
                {viewUrl && (
                  <a href={viewUrl} data-fancybox={`${group}-eye`} className="absolute top-1/2 -translate-y-1/2 right-[25%] z-10 logo-hover max-sm:hidden" aria-label={labels.view}>
                    <i
                      className="icon-eye flex-center text-white text-from-20 text-to-24 size-from-50 size-to-80 bg-primary filter-[drop-shadow(0_10px_30px_rgba(242,112,7,0.50))] rounded-full"
                      aria-hidden="true"
                    ></i>
                  </a>
                )}
                {/* Part of the design. */}
                <div className="absolute top-[20%] z-4 left-0 opacity-0 pointer-events-none md:group-hover:opacity-100 duration-500">
                  <img
                    className="full-contain rounded-t-[30px] max-lg:rounded-t-[20px] max-md:rounded-t-[15px]"
                    src="/assets/image/certificate/line.webp"
                    alt=""
                    aria-hidden="true"
                    loading="lazy"
                  />
                </div>
                <a {...(viewUrl ? { href: viewUrl, 'data-fancybox': group } : {})} className="image w-full h-300 relative z-6 max-sm:h-250">
                  <Media media={certificate.image} fallbackMedia={fallbackMedia} alt={certificate.title} className="full-contain" width="213" height="300" loading="lazy" />
                </a>
                <div className="flex flex-col items-start w-full gap-12 relative z-2 max-sm:items-center max-sm:text-center">
                  <h2 className="text-from-16 text-to-20 text-black font-medium tracking-[-0.2px]">{certificate.title}</h2>
                  <div className="max-sm:flex max-sm:items-center max-sm:gap-10">
                    {certificate.fileUrl && (
                      <a
                        href={certificate.fileUrl}
                        download
                        className="icon-download flex-center text-primary text-[14px] p-10 border border-[#D1D1D1] rounded-md md:hover:bg-primary md:hover:text-white duration-500 md:hover:border-primary"
                        aria-label={labels.download}
                      ></a>
                    )}
                    {viewUrl && (
                      <a
                        href={viewUrl}
                        data-fancybox={`${group}-mobile`}
                        className="icon-eye sm:hidden flex-center text-primary text-[14px] p-10 border border-[#D1D1D1] rounded-md md:hover:bg-primary md:hover:text-white duration-500 md:hover:border-primary"
                        aria-label={labels.view}
                      ></a>
                    )}
                  </div>
                </div>
              </div>
            )
          })}
        </div>
      )}

      {filtered.length > perPage && <LoadMore label={labels.more} size="text-from-14 text-to-16" onClick={() => setPerPage(perPage + PER_PAGE)} />}
    </div>
  )
}
