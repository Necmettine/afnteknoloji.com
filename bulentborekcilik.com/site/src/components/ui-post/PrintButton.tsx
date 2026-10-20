'use client'

/** The post page's print button (post/detail.blade.php: onclick="window.print()"). */
export function PrintButton({ label }: { label: string }) {
  return (
    <button
      type="button"
      onClick={() => window.print()}
      aria-label={label}
      className="icon-printer flex-center text-from-18 text-to-25 cursor-pointer text-black/30 md:hover:text-primary duration-500"
    ></button>
  )
}
