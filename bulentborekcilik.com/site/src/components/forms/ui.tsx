'use client'

import { useEffect, useMemo, useRef, useState, type ReactNode } from 'react'

/**
 * Ports of resources/views/components/ui/form/*.blade.php (x-ui.form.input, textarea, select,
 * acceptance, label, error) and x-ui.popups.notice, with the same class strings per variant:
 * `light` franchising.html's cream fields, `dark` the footer form, `contact` contact.html's form,
 * `outline` career.html's transparent fields. `default` is the components' own default (light).
 */
export type FieldVariant = 'light' | 'outline' | 'contact' | 'dark' | 'default'

const cx = (...parts: (string | false | null | undefined)[]) => parts.filter(Boolean).join(' ')

const INPUT: Record<string, string> = {
  dark: 'peer block h-60 w-full appearance-none! border! rounded-[17px] border-solid! border-white/20! bg-transparent! px-20 text-white duration-500 outline-none! placeholder:text-white/70 hover:border-white! focus:border-white! focus:ring-0! max-sm:h-50',
  contact:
    'peer block h-55 w-full appearance-none! border! rounded-[10px] border-solid! border-white/20! bg-transparent! placeholder:text-[12px] placeholder:text-white/40 px-20 text-white duration-500 outline-none! hover:border-white! focus:border-white! focus:ring-0! max-sm:h-50',
  outline:
    'peer hover:border-primary! font-light focus:border-primary! block h-60 w-full appearance-none! rounded-lg border! border-solid! border-black/40! bg-transparent! px-20 text-black! duration-500 outline-none! placeholder:text-black/50! focus:ring-0! max-md:h-50',
  light:
    'peer block h-60 w-full appearance-none! border! rounded-[10px] border-solid! border-black/40! bg-[#F9F6F2]! md:hover:bg-white! focus:bg-white! placeholder:text-[16px] placeholder:text-black/50 px-20 text-black duration-500 outline-none! hover:border-primary! focus:border-primary! focus:ring-0! max-sm:h-50',
}

const TEXTAREA: Record<string, string> = {
  dark: 'peer block h-100 w-full resize-none appearance-none! border! rounded-[17px] border-solid! border-white/20! bg-transparent! px-20 py-20 text-white duration-500 outline-none! placeholder:text-white/70 hover:border-white! focus:border-white! focus:ring-0! max-sm:h-120',
  contact:
    'peer block h-90 w-full resize-none appearance-none! border! rounded-[10px] border-solid! border-white/20! bg-transparent! placeholder:text-[12px] placeholder:text-white/40 px-20 py-20 text-white duration-500 outline-none! hover:border-white! focus:border-white! focus:ring-0! max-sm:h-120',
  light:
    'peer block h-100 w-full resize-none appearance-none! border! rounded-[10px] border-solid! border-black/40! bg-[#F9F6F2]! md:hover:bg-white! focus:bg-white! placeholder:text-[16px] placeholder:text-black/50 px-20 py-20 text-black duration-500 outline-none! hover:border-primary! focus:border-primary! focus:ring-0! max-sm:h-120',
}

const SELECT: Record<string, string> = {
  dark: 'peer block h-60 w-full appearance-none! border! rounded-[17px] border-solid! border-white/20! bg-transparent! px-20 text-[12px] duration-500 outline-none! hover:border-white! focus:border-white! focus:ring-0! max-sm:h-50',
  contact:
    'peer hover:border-white! font-light focus:border-white! block h-55 w-full appearance-none! rounded-[10px] border! border-solid! text-[12px] uppercase border-white/20! bg-transparent! px-20 duration-500 outline-none! max-md:h-50',
  outline:
    'peer hover:border-primary! font-light focus:border-primary! block h-60 w-full appearance-none! rounded-lg border! border-solid! border-black/40! bg-transparent! px-20 pr-50 duration-500 outline-none! max-md:h-50',
  light:
    'peer block h-60 max-md:h-50 w-full appearance-none rounded-[10px] border border-black/40 md:hover:border-primary focus:border-primary bg-[#F9F6F2] md:hover:bg-white! focus:bg-white! px-20 text-[16px] font-light outline-none duration-500',
}

const SELECT_TEXT: Record<string, [string, string, string]> = {
  dark: ['text-white', 'text-white/70', 'text-white'],
  outline: ['text-black', 'text-black/50', 'text-primary'],
  contact: ['text-white', 'text-white/40', 'text-white/30'],
  light: ['text-black', 'text-black/40', 'text-black'],
}

const ACCEPTANCE: Record<string, [string, string, string]> = {
  dark: ['size-20 rounded-full before:rounded-full border-white/30 bg-transparent peer-checked:border-white', 'text-[14px] font-medium text-white/50', 'items-center'],
  contact: [
    'size-20 mt-5 rounded-[5px] before:rounded-sm border-white/30 bg-transparent peer-checked:border-white',
    'text-from-14 text-to-16 font-medium text-white/50',
    'items-start',
  ],
  outline: ['size-20 rounded-full before:rounded-full border-black/30 bg-transparent peer-checked:border-black', 'text-[16px] font-medium text-[#6D6D6D]/85', 'items-center'],
  light: ['size-20 mt-5 rounded-[5px] before:rounded-xs border-black/30 bg-[#F9F6F2] peer-checked:border-black', 'text-[14px] text-black/50', 'items-start'],
}

/** The consent link's look inside each variant's label (vendor form-builder checkbox field, as rendered live). */
export const TRIGGER: Record<string, string> = {
  dark: 'trigger relative z-20 inline-block cursor-pointer font-semibold text-white/70 duration-500 md:hover:text-white',
  contact: 'trigger relative z-20 inline-block cursor-pointer font-semibold text-white/70 duration-500 md:hover:text-white',
  outline: 'trigger md:hover:text-primary relative z-20 inline-block cursor-pointer font-semibold text-black duration-500',
  light: 'trigger relative z-20 inline-block cursor-pointer font-semibold text-black/70 duration-500 md:hover:text-black',
}

export const variantKey = (v: FieldVariant): 'light' | 'outline' | 'contact' | 'dark' => (v === 'default' ? 'light' : v)

/** x-ui.form.error */
export function FieldError({ message, className }: { message?: string | null; className?: string }) {
  if (!message) return null
  return <p className={cx('text-[12px] text-red-500 pt-5 px-20', className)}>{message}</p>
}

/** x-ui.form.label: screen readers only, except the dark form's small caption above the field. */
export function FieldLabel({ htmlFor, label, hideLabel, required, variant }: { htmlFor: string; label?: string | null; hideLabel?: boolean; required?: boolean; variant: FieldVariant }) {
  if (!label) return null
  if (variantKey(variant) === 'dark' && !hideLabel) {
    return (
      <label htmlFor={htmlFor} className="absolute -top-2 left-0 px-20">
        <span className="text-[8px] text-white/40 font-medium uppercase tracking-[0.3px]">
          {label}
          {required ? ' *' : ''}
        </span>
      </label>
    )
  }
  return (
    <label htmlFor={htmlFor} className="sr-only">
      {label}
    </label>
  )
}

/** The dark form shows its label above the field; a placeholder that only repeats it is dropped. */
function placeholderFor(variant: FieldVariant, label?: string | null, placeholder?: string | null, hideLabel?: boolean, required?: boolean) {
  let p = placeholder
  if (variantKey(variant) === 'dark' && !hideLabel && p === label) p = null
  return p ? `${p}${required ? ' *' : ''}` : undefined
}

type Common = {
  id: string
  name: string
  label?: string | null
  hideLabel?: boolean
  placeholder?: string | null
  required?: boolean
  variant: FieldVariant
  className?: string
  error?: string | null
}

/**
 * The old site's phone format (animation.js phoneAutoFormat): 0 (5xx) xxx-xxxx. Done here for
 * React-held inputs, which the legacy script skips (`data-react-mask`): its direct DOM writes
 * never reached React state, so the field emptied on the next render.
 */
export function formatPhoneInput(value: string): string {
  value = value.replace(/\D/g, '')
  if (value && value[0] !== '0') value = '0' + value
  if (value === '0') return ''
  const m = value.match(/(\d{0,1})(\d{0,3})(\d{0,3})(\d{0,4})/)
  return m ? (!m[2] ? m[1] : `${m[1]} (${m[2]}) ${m[3]}${m[4] ? '-' + m[4] : ''}`) : ''
}

/** x-ui.form.input */
export function TextInput({
  type = 'text',
  value,
  onChange,
  ...p
}: Common & { type?: string; value: string; onChange: (value: string) => void }) {
  return (
    <div className={cx('item group/item relative cursor-pointer', p.className)}>
      <span className="group">
        <FieldLabel htmlFor={p.id} label={p.label} hideLabel={p.hideLabel} required={p.required} variant={p.variant} />
        <input
          type={type}
          name={p.name}
          id={p.id}
          size={40}
          placeholder={placeholderFor(p.variant, p.label, p.placeholder, p.hideLabel, p.required)}
          required={p.required}
          className={INPUT[variantKey(p.variant)]}
          value={value}
          onChange={(e) => onChange(type === 'tel' ? formatPhoneInput(e.target.value) : e.target.value)}
          {...(type === 'tel' ? { 'data-react-mask': '' } : {})}
        />
      </span>
      <FieldError message={p.error} />
    </div>
  )
}

/** x-ui.form.textarea (career's outline form uses the light one: the component has no outline case). */
export function TextArea({ value, onChange, rows = 3, ...p }: Common & { value: string; onChange: (value: string) => void; rows?: number }) {
  const v = variantKey(p.variant)
  return (
    <div className={cx('item group/item relative cursor-pointer', p.className)}>
      <span className="group">
        <FieldLabel htmlFor={p.id} label={p.label} hideLabel={p.hideLabel} required={p.required} variant={p.variant} />
        <textarea
          name={p.name}
          id={p.id}
          cols={40}
          rows={rows}
          placeholder={placeholderFor(p.variant, p.label, p.placeholder, p.hideLabel, p.required)}
          required={p.required}
          className={TEXTAREA[v] ?? TEXTAREA.light}
          value={value}
          onChange={(e) => onChange(e.target.value)}
        />
      </span>
      <FieldError message={p.error} />
    </div>
  )
}

export type Option = { value: string; label: string }

/** searchable-select.js's search key: lower case, Turkish letters folded to their plain forms. */
const searchKey = (value: string) =>
  String(value ?? '')
    .trim()
    .toLocaleLowerCase('tr')
    .replace(/[çğıöşüâîû]/g, (l) => ({ ç: 'c', ğ: 'g', ı: 'i', ö: 'o', ş: 's', ü: 'u', â: 'a', î: 'i', û: 'u' })[l] ?? l)

/**
 * x-ui.form.select with its searchableSelect (resources/js/alpine-components/searchable-select.js):
 * the native select stays (hidden by `.js .native-select`) and the list with its search box is
 * drawn beside it. Alpine drove it on the old site; React state does here, same markup.
 */
export function SearchableSelect({
  value,
  onChange,
  options,
  disabled,
  searchable = true,
  searchPlaceholder,
  emptyText,
  ...p
}: Common & {
  value: string
  onChange: (value: string) => void
  options: Option[]
  disabled?: boolean
  searchable?: boolean
  searchPlaceholder: string
  emptyText: string
}) {
  const v = variantKey(p.variant)
  const control = SELECT[v]
  const [valueClass, placeholderClass, iconClass] = SELECT_TEXT[v]
  const [open, setOpen] = useState(false)
  const [query, setQuery] = useState('')
  const [highlighted, setHighlighted] = useState(0)
  // Alpine drew the trigger's colour (`:class`) and the option list only in the browser; the
  // server markup keeps them out so it matches the live site's, and they appear once hydrated.
  const [mounted, setMounted] = useState(false)
  useEffect(() => setMounted(true), [])
  const root = useRef<HTMLDivElement>(null)
  const trigger = useRef<HTMLButtonElement>(null)
  const search = useRef<HTMLInputElement>(null)
  const list = useRef<HTMLUListElement>(null)

  let placeholder = p.placeholder
  if (v === 'dark' && !p.hideLabel && placeholder === p.label) placeholder = null
  const placeholderText = `${placeholder ?? ''}${p.required ? ' *' : ''}`

  const filtered = useMemo(() => {
    const q = searchKey(query)
    return q === '' ? options : options.filter((o) => searchKey(o.label).includes(q))
  }, [options, query])
  const selectedLabel = options.find((o) => o.value === value)?.label ?? ''

  const close = (focus = true) => {
    if (!open) return
    setOpen(false)
    if (focus) trigger.current?.focus()
  }

  // x-on:keydown.escape.window / x-on:click.outside
  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && close()
    const onClick = (e: MouseEvent) => root.current && !root.current.contains(e.target as Node) && close(false)
    window.addEventListener('keydown', onKey)
    document.addEventListener('click', onClick)
    return () => {
      window.removeEventListener('keydown', onKey)
      document.removeEventListener('click', onClick)
    }
  })

  useEffect(() => {
    if (open) search.current?.focus()
  }, [open])

  useEffect(() => {
    if (open) list.current?.querySelector('[data-highlighted="true"]')?.scrollIntoView({ block: 'nearest' })
  }, [highlighted, open])

  const show = () => {
    if (disabled) return
    setQuery('')
    setHighlighted(Math.max(0, options.findIndex((o) => o.value === value)))
    setOpen(true)
  }
  const choose = (option: Option) => {
    onChange(option.value)
    setOpen(false)
    trigger.current?.focus()
  }
  const move = (step: number) => {
    if (!open) return show()
    const last = filtered.length - 1
    if (last < 0) return
    setHighlighted((h) => Math.min(Math.max(h + step, 0), last))
  }

  return (
    <div ref={root} className={cx('item relative cursor-pointer', p.className)}>
      <FieldLabel htmlFor={p.id} label={p.label} hideLabel={p.hideLabel} required={p.required} variant={p.variant} />

      <select
        name={p.name}
        id={p.id}
        required={p.required}
        disabled={disabled}
        className={cx(control, 'native-select text-black/40 valid:text-black! disabled:opacity-50')}
        value={value}
        onChange={(e) => onChange(e.target.value)}
      >
        {placeholder ? <option value="">{placeholderText}</option> : null}
        {options.map((o) => (
          <option key={o.value} value={o.value}>
            {o.label}
          </option>
        ))}
      </select>

      <div className="js-only relative">
        <button
          type="button"
          ref={trigger}
          onClick={() => (open ? close() : show())}
          onKeyDown={(e) => {
            if (e.key === 'ArrowDown') (e.preventDefault(), move(1))
            if (e.key === 'ArrowUp') (e.preventDefault(), move(-1))
          }}
          disabled={disabled}
          aria-expanded={open}
          aria-haspopup="listbox"
          aria-controls={`${p.id}-list`}
          className={cx(control, 'flex items-center justify-between gap-12 pr-45 text-left cursor-pointer disabled:cursor-not-allowed disabled:opacity-50')}
        >
          <span className={cx('truncate', mounted && (selectedLabel ? valueClass : placeholderClass))}>{selectedLabel || placeholderText}</span>
        </button>
        <div
          className={cx('pointer-events-none absolute top-1/2 right-20 flex -translate-y-1/2 items-center justify-center duration-500', open && 'rotate-180')}
          aria-hidden="true"
        >
          <i className={cx('icon-chevron-down flex-center', iconClass, 'text-[12px] duration-500 max-md:text-[8px]')}></i>
        </div>

        <div
          style={open ? undefined : { display: 'none' }}
          className="absolute left-0 right-0 top-[calc(100%+8px)] z-30 overflow-hidden rounded-[10px] border border-black/10 bg-white shadow-2xl"
        >
          {searchable ? (
            <div className="border-b border-black/10 p-8">
              <input
                type="search"
                ref={search}
                value={query}
                onChange={(e) => {
                  setQuery(e.target.value)
                  setHighlighted(0)
                }}
                onKeyDown={(e) => {
                  if (e.key === 'ArrowDown') (e.preventDefault(), move(1))
                  if (e.key === 'ArrowUp') (e.preventDefault(), move(-1))
                  if (e.key === 'Enter') {
                    e.preventDefault()
                    const option = filtered[highlighted]
                    if (option) choose(option)
                  }
                }}
                placeholder={searchPlaceholder}
                aria-label={searchPlaceholder}
                className="w-full rounded-full border border-black/10 bg-[#F9F6F2] px-16 py-8 text-[14px] text-black placeholder:text-black/40 outline-none duration-500 focus:border-primary focus:bg-white"
              />
            </div>
          ) : null}

          <ul ref={list} id={`${p.id}-list`} role="listbox" className="max-h-260 overflow-y-auto py-4" data-lenis-prevent="">
            {(open ? filtered : []).map((option, index) => (
              <li
                key={option.value}
                role="option"
                aria-selected={option.value === value}
                data-highlighted={index === highlighted ? 'true' : 'false'}
                onClick={() => choose(option)}
                onMouseEnter={() => setHighlighted(index)}
                className={cx(
                  'cursor-pointer px-16 py-8 text-[14px] text-black/70 duration-200',
                  (index === highlighted || option.value === value) && 'bg-primary/10 text-primary',
                )}
              >
                {option.label}
              </li>
            ))}
            <li style={filtered.length === 0 ? undefined : { display: 'none' }} className="px-16 py-12 text-[14px] text-black/40">
              {emptyText}
            </li>
          </ul>
        </div>
      </div>

      <FieldError message={p.error} />
    </div>
  )
}

/** x-ui.form.acceptance: the consent checkbox. `children` is the label (may hold the notice trigger). */
export function Acceptance({
  id,
  name,
  required,
  variant,
  className,
  checked,
  onChange,
  error,
  children,
}: {
  id: string
  name: string
  required?: boolean
  variant: FieldVariant
  className?: string
  checked: boolean
  onChange: (checked: boolean) => void
  error?: string | null
  children: ReactNode
}) {
  const [box, labelClass, align] = ACCEPTANCE[variantKey(variant)]
  return (
    <div className={cx('item group/item form-el group/form group relative py-10', className)}>
      <div className={cx('form-el flex h-full gap-15', align)}>
        <input
          type="checkbox"
          name={name}
          id={id}
          required={required}
          className="peer absolute top-0 left-0 z-10 h-full w-full cursor-pointer opacity-0"
          checked={checked}
          onChange={(e) => onChange(e.target.checked)}
        />
        <div
          className={cx(
            'box relative shrink-0 border border-solid duration-450 before:absolute before:top-[50%] before:left-[50%] before:h-[50%] before:w-[50%] before:translate-x-[-50%] before:translate-y-[-50%] before:scale-0 before:bg-primary before:opacity-0 before:duration-450 peer-checked:before:scale-100! peer-checked:before:opacity-100!',
            box,
          )}
        ></div>
        <label htmlFor={id} className={cx('relative leading-[1.4]', labelClass)}>
          {children}
        </label>
      </div>
      <FieldError message={error} />
    </div>
  )
}

/** The `<input type="button" popovertarget>` that opens a notice from inside a consent label. */
export function NoticeTrigger({ target, value, variant }: { target: string; value: string; variant: FieldVariant }) {
  return <input type="button" className={TRIGGER[variantKey(variant)]} popoverTarget={target} popoverTargetAction="show" value={value} />
}

/** x-ui.popups.notice: an information notice popover, opened via popovertarget="{id}". */
export function Notice({ id, html, closeLabel }: { id: string; html: string; closeLabel: string }) {
  return (
    <dialog
      id={id}
      popover=""
      className="group/dialog pointer-events-none fixed inset-0 m-0 grid size-full grid-cols-1 overflow-x-hidden overflow-y-auto border-none bg-transparent p-(--side-space) transition-discrete duration-300 backdrop:bg-black/10 backdrop:opacity-0 backdrop:backdrop-blur-xl backdrop:transition-discrete backdrop:duration-300 open:pointer-events-auto open:backdrop:opacity-100 open:starting:backdrop:opacity-0"
      data-lenis-prevent=""
    >
      <button type="button" className="absolute inset-0 block size-full cursor-pointer opacity-0" popoverTarget={id} popoverTargetAction="hide" aria-label={closeLabel}></button>

      <div className="ease-brave-strangers h-[95vh] overflow-auto p-from-24 p-to-80 relative m-auto hidden w-full md:rounded-[35px] max-w-5xl -translate-y-[5%] border border-black/20 bg-white opacity-0 transition-discrete duration-300 group-open/dialog:block group-open/dialog:translate-y-0 group-open/dialog:opacity-100 group-open/dialog:delay-150 group-open/dialog:starting:translate-y-[5%] group-open/dialog:starting:opacity-0">
        <button
          type="button"
          className="group size-from-24 size-to-120 flex cursor-pointer items-center justify-center max-xl:mr-0 max-xl:ml-auto xl:absolute xl:top-0 xl:right-0"
          popoverTarget={id}
          popoverTargetAction="hide"
          aria-label={closeLabel}
        >
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" className="size-from-16 size-to-24 fill-black duration-250 group-hover:-rotate-90" aria-hidden="true">
            <path d="M1.64,0c.34.08.67.15.94.4l9.4,9.39L21.42.4c.27-.24.6-.32.94-.4h.19c.29.08.51.12.76.29.77.51.9,1.52.35,2.25l-9.46,9.47,9.42,9.42c1.2,1.52-.7,3.4-2.22,2.18l-9.38-9.36L2.36,23.79c-.98.54-2.1,0-2.36-1.07v-.52c.09-.3.2-.59.42-.82l9.37-9.37L.42,2.65c-.22-.23-.31-.53-.42-.82v-.52C.15.81.39.42.86.18l.59-.18h.19Z" />
          </svg>
        </button>

        <article className="prose prose-legal relative z-5 block w-full" dangerouslySetInnerHTML={{ __html: html }} />
      </div>
    </dialog>
  )
}

