import type { RelationshipField } from 'payload'

import { FORMS } from './relations'

type FormOptions = {
  name?: string
  label?: string
  description?: string
  required?: boolean
}

/**
 * The form-builder `FormSelect`: Filament stores the form's integer id. Here it is a relation to
 * `forms` with the same field name; the migration maps old form ids to Payload ids (by the form's
 * `key`, e.g. career / contact / franchising / corporate_order).
 */
export const formField = ({ name = 'form_id', label = 'Form', description, required = true }: FormOptions = {}): RelationshipField => ({
  name,
  label,
  type: 'relationship',
  relationTo: FORMS,
  required,
  admin: description ? { description } : undefined,
})
