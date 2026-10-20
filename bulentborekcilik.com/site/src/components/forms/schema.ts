import type { Form } from '@/payload-types'

/**
 * The form builder's field model, shared by the client form (SiteForm/FormClient) and the submit
 * route, so both decide visibility, layout and stored shapes the same way.
 */

export type FormField = NonNullable<Form['fields']>[number]
export type FieldType = FormField['type']
export type Option = { value: string; label: string }

/** What the client needs of a field (rich text already turned into HTML on the server). */
export type ClientField = {
  key: string
  type: FieldType
  width: 'full' | 'half'
  required: boolean
  label: string
  placeholder: string | null
  help: string | null
  options: Option[]
  consent: { linkText: string; html: string } | null
  showWhen: { field: string; operator: 'equals' | 'not_equals'; value: string } | null
}

/** Dataset/context selects were plain `select`s in the old package: submissions store that type. */
export const storedType = (type: FieldType): string =>
  type === 'country' || type === 'province' || type === 'district' || type === 'position' ? 'select' : type

export const isSelect = (type: FieldType) => storedType(type) === 'select'

/** The package's value-to-string for conditions: true '1', false '0', null/arrays '', strings trimmed. */
export function conditionString(value: unknown): string {
  if (value === true) return '1'
  if (value === false) return '0'
  if (value == null || Array.isArray(value)) return ''
  return String(value).trim()
}

/** visibility.conditions[0]: show_when field equals / not_equals value. */
export function isVisible(field: Pick<ClientField, 'showWhen'>, values: Record<string, unknown>): boolean {
  const c = field.showWhen
  if (!c || !c.field) return true
  const current = conditionString(values[c.field])
  return c.operator === 'not_equals' ? current !== c.value : current === c.value
}

/**
 * The old schema had sections of one or two columns; Payload keeps a width per field (a field
 * of a two-column section is `half`). Consecutive halves pair up into a two-column section, a
 * run of full-width fields is one single-column section, which redraws the old layout.
 */
export function sections<F extends { width: 'full' | 'half' }>(fields: F[]): { half: boolean; columns: F[][] }[] {
  const out: { half: boolean; columns: F[][] }[] = []
  for (let i = 0; i < fields.length; i++) {
    const f = fields[i]
    if (f.width === 'half') {
      const next = fields[i + 1]
      if (next?.width === 'half') {
        out.push({ half: true, columns: [[f], [next]] })
        i++
      } else out.push({ half: true, columns: [[f]] })
    } else {
      const last = out[out.length - 1]
      if (last && !last.half) last.columns[0].push(f)
      else out.push({ half: false, columns: [[f]] })
    }
  }
  return out
}

/** The label with the consent link's text in place of `{link}` (how submissions store it). */
export const plainLabel = (field: Pick<ClientField, 'label' | 'consent'>) => field.label.replace('{link}', field.consent?.linkText ?? '')

/** The CV field's rules (`file_kinds: [pdf, image]`, `max_size_kb: 5120`); Payload's form has no per-field file settings. */
export const FILE_EXTENSIONS = ['pdf', 'jpg', 'jpeg', 'png', 'webp', 'gif']
export const FILE_MAX_KB = 5120
