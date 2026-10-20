import type { T } from '@/lib/i18n'

/** Port of components/page-blocks/franchising/partials/process-arrow.blade.php: franchising.html's history-prev / history-next button. */
export function ProcessArrow({ direction, t }: { direction: 'prev' | 'next'; t: T }) {
  return (
    <div
      className={`history-${direction} group/button size-from-45 size-to-60 relative flex cursor-pointer items-center justify-center gap-30 duration-500 max-lg:gap-20 max-md:gap-12 [&.disabled]:pointer-events-none [&.disabled]:opacity-30`}
      role="button"
      aria-label={direction === 'prev' ? t('Önceki') : t('Sonraki')}
    >
      <div className="flex-center! pointer-events-none static! translate-x-0 translate-y-0 cursor-pointer after:hidden">
        <svg className="size-from-45 size-to-60 relative rounded-full border-2 border-solid border-primary/30 duration-500" width="62" height="62" viewBox="0 0 80 80" fill="none">
          <circle cx="40" cy="40" r="39.5"></circle>
          <circle
            style={{ strokeDasharray: 251.3, strokeDashoffset: 251.3, strokeWidth: '5px' }}
            className="outer stroke-primary duration-500 md:group-hover/button:[stroke-dashoffset:0]!"
            cx="40"
            cy="40"
            r="40"
          ></circle>
        </svg>
        <i
          className={`icon icon-chevron-down absolute top-1/2 left-1/2 flex -translate-x-1/2 -translate-y-1/2 ${direction === 'prev' ? 'rotate-90' : '-rotate-90'} items-center justify-center text-primary duration-500`}
        ></i>
      </div>
    </div>
  )
}
