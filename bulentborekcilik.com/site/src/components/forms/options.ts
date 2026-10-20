import countries from '@/data/countries.json'
import locations from '@/data/tr-locations.json'
import type { Locale } from '@/lib/i18n'

import type { LocationsFile } from '@/components/order/locations'

import type { FormField, Option } from './schema'

/**
 * The form builder's dataset options (form_builder_dataset_items, see scripts/build-locations.ts):
 * countries by ISO code, provinces and districts by their dataset value, labelled per locale.
 */

const places = locations as LocationsFile
const countryList = countries as { value: string; tr: string; en: string }[]

export const countryOptions = (locale: Locale): Option[] => countryList.map((c) => ({ value: c.value, label: c[locale] || c.tr }))

export const provinceOptions = (locale: Locale): Option[] =>
  places.provinces.map((p) => ({ value: p.value, label: locale === 'en' ? p.en || p.name : p.name }))

/** province value -> its districts */
export const districtOptions = (locale: Locale): Record<string, Option[]> =>
  Object.fromEntries(
    places.provinces.map((p) => [p.value, p.districts.map((d) => ({ value: d.value, label: locale === 'en' ? d.en || d.name : d.name }))]),
  )

/** A field's own choices (manual options, a dataset or the page's positions). Districts depend on the province. */
export function fieldOptions(field: FormField, locale: Locale, positions: string[] = []): Option[] {
  switch (field.type) {
    case 'select':
      return (field.options ?? []).map((o) => ({ value: o.value, label: o.label || o.value }))
    case 'country':
      return countryOptions(locale)
    case 'province':
      return provinceOptions(locale)
    case 'position':
      return positions.map((p) => ({ value: p, label: p }))
    default:
      return []
  }
}
