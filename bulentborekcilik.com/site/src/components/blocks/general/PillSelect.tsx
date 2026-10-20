'use client'

import { useEffect, useRef, useState } from 'react'

/**
 * Port of components/ui/pill-select.blade.php (blog-list.html's `custom-select`). The old one was
 * Alpine driving a Livewire property; here React state does the same and `onSelect` sets the value.
 */
export function PillSelect({
  label,
  options,
  selected,
  onSelect,
  className,
}: {
  label: string
  options: [string, string][]
  selected: string
  onSelect: (value: string) => void
  className?: string
}) {
  const [open, setOpen] = useState(false)
  const root = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!open) return
    const onClick = (e: MouseEvent) => {
      if (root.current && !root.current.contains(e.target as Node)) setOpen(false)
    }
    document.addEventListener('click', onClick)
    return () => document.removeEventListener('click', onClick)
  }, [open])

  const current = selected !== '' ? (options.find(([value]) => value === selected)?.[1] ?? label) : label

  return (
    <div
      ref={root}
      onKeyDown={(e) => e.key === 'Escape' && setOpen(false)}
      className={`max-md:max-w-full max-md:min-w-full group bg-secondary md:hover:bg-primary [&.is-active]:bg-primary relative my-auto h-full min-w-0 w-full xl:min-w-250 max-xl:min-w-200 rounded-full duration-500 max-md:w-full max-sm:mx-0 md:max-w-450${className ? ` ${className}` : ''}${open ? ' is-active' : ''}`}
    >
      <button
        type="button"
        onClick={() => setOpen(!open)}
        aria-expanded={open ? 'true' : 'false'}
        aria-label={label}
        className="current mx-auto my-auto flex h-60 w-full min-w-0 cursor-pointer items-center justify-between gap-15 p-15 px-from-15 px-to-30 duration-500 max-lg:mx-auto max-md:mx-0 max-md:h-50 max-md:w-full max-md:max-w-full max-md:gap-8 max-md:px-20 max-md:py-15"
      >
        <span className="title-field flex min-w-0 flex-1 items-center justify-start">
          <span className="text text-from-14 text-to-18 min-w-0 max-w-full truncate font-medium text-black duration-500 group-[&.is-active]:text-white md:group-hover:text-white">{current}</span>
        </span>
        <span className="flex shrink-0 flex-col items-center justify-center">
          <i className="icon-chevron-down flex-center text-[12px] text-black duration-500 group-[&.is-active]:rotate-180 group-[&.is-active]:text-white md:group-hover:text-white" aria-hidden="true"></i>
        </span>
      </button>
      <div className="options invisible absolute top-[calc(100%+1px)] left-0 block w-full translate-y-15 overflow-hidden rounded-[15px] border border-solid border-black/10 bg-white p-15 opacity-0 duration-500 group-[&.is-active]:visible group-[&.is-active]:translate-y-10 group-[&.is-active]:opacity-100">
        <ul role="listbox" aria-label={label} className="list scrollbar-thumb-first scrollbar scrollbar-track-black/10 scrollbar-w-[5px] grid h-full max-h-250 min-w-0 overflow-x-hidden overflow-y-auto">
          {options.map(([value, text]) => (
            <li
              key={value}
              role="option"
              aria-selected={value === selected ? 'true' : 'false'}
              onClick={() => {
                setOpen(false)
                onSelect(value)
              }}
              className={`option border-primary/10 md:hover:border-primary md:hover:text-primary flex min-w-0 cursor-pointer items-center gap-15 border-b py-13 text-[14px] text-black/70 duration-500${value === selected ? ' is-selected text-primary' : ''}`}
            >
              <span className="text min-w-0 max-w-full truncate text-[14px] font-medium">{text}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  )
}
