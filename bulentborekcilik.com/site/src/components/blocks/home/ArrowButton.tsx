/**
 * The round prev/next arrow the sliders share (home/best-sellers, home/hero-slider,
 * about-us/history): an outlined circle whose outer ring draws in on hover, and a chevron.
 */
export function ArrowButton({
  className,
  label,
  rotation,
  ring,
  outerClassName,
  iconColor,
  background,
}: {
  /** The Swiper navigation class (`swiperPastryHome-prev` …), first in the class list. */
  className: string
  label: string
  rotation: string
  /** The svg's border colour class. */
  ring: string
  /** The outer circle's classes. */
  outerClassName: string
  iconColor: string
  /** The button's own background class (best-sellers paints it `bg-secondary`), after its size classes. */
  background?: string
}) {
  return (
    <div className="logo-hover">
      <div
        className={`${className} group/button size-from-45 size-to-60 ${background ? `${background} ` : ''}relative flex cursor-pointer items-center justify-center gap-30 duration-500 max-lg:gap-20 max-md:gap-12 [&.disabled]:pointer-events-none [&.disabled]:opacity-30`}
        role="button"
        aria-label={label}
      >
        <div className="flex-center! pointer-events-none static! translate-x-0 translate-y-0 cursor-pointer after:hidden">
          <svg
            className={`size-from-45 size-to-60 relative rounded-full border-2 border-solid ${ring} duration-500`}
            width="62"
            height="62"
            viewBox="0 0 80 80"
            fill="none"
            aria-hidden="true"
          >
            <circle cx="40" cy="40" r="39.5"></circle>
            <circle
              style={{ strokeDasharray: '251.3', strokeDashoffset: '251.3', strokeWidth: '5px' }}
              className={outerClassName}
              cx="40"
              cy="40"
              r="40"
            ></circle>
          </svg>
          <i
            className={`icon icon-chevron-down absolute top-1/2 left-1/2 flex -translate-x-1/2 -translate-y-1/2 ${rotation} items-center justify-center ${iconColor} duration-500`}
            aria-hidden="true"
          ></i>
        </div>
      </div>
    </div>
  )
}
