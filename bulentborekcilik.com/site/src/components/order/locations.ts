import { mediaSrcset, mediaUrl } from '@/components/ui/Media'
import locations from '@/data/tr-locations.json'
import { phoneDisplay } from '@/lib/format'
import type { Locale } from '@/lib/i18n'
import { getSettings, payload } from '@/lib/payload'
import type { Dealer, Media } from '@/payload-types'

/**
 * The checkout's places (Checkout::provinces()/districts(), nnjeim/world limited to Turkey) and
 * dealers. The lists are compared BY NAME, as the dealers' province/district were written with
 * the same names (scripts/build-locations.ts checks the two old lists agree).
 */

export type LocationsFile = {
  provinces: { value: string; name: string; en: string; districts: { value: string; name: string; en: string }[] }[]
}
const data = locations as LocationsFile

/** Province names, in the list's (alphabetical) order. */
export const provinceNames = () => data.provinces.map((p) => p.name)

export const districtNames = (province: string) => data.provinces.find((p) => p.name === province)?.districts.map((d) => d.name) ?? []

/** province name -> district names, for the checkout's client side lists. */
export const checkoutPlaces = (): Record<string, string[]> => Object.fromEntries(data.provinces.map((p) => [p.name, p.districts.map((d) => d.name)]))

export type DealerCard = {
  id: number
  name: string
  address: string | null
  phone: string | null
  image: string
  srcset: string | null
}

/** Dealer::cardImage(): the dealer's picture, else the site's default picture. */
function cardImage(dealer: Dealer, fallback: Media | number | null | undefined) {
  const own = typeof dealer.image === 'object' ? dealer.image : null
  const media = mediaUrl(own) ? own : typeof fallback === 'object' ? fallback : null
  return { image: mediaUrl(media) ?? '', srcset: mediaSrcset(media) }
}

/** Checkout::dealers(): the active dealers of the district, in panel order. */
export async function activeDealers(province: string, district: string, locale: Locale): Promise<DealerCard[]> {
  if (!province || !district) return []
  const [res, settings] = await Promise.all([
    (await payload()).find({
      collection: 'dealers',
      where: { and: [{ isActive: { equals: true } }, { province: { equals: province } }, { district: { equals: district } }] },
      sort: '_order',
      depth: 1,
      limit: 200,
      pagination: false,
    }),
    getSettings(locale),
  ])
  return (res.docs as Dealer[]).map((d) => ({
    id: d.id,
    name: d.name,
    address: d.address ?? null,
    phone: d.phone ? phoneDisplay(d.phone) : null,
    ...cardImage(d, settings.general?.defaultImage),
  }))
}
