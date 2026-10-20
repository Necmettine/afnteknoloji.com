import type { T } from '@/lib/i18n'

/** Port of components/page-blocks/general/partials/scroll-button.blade.php: scrolls to the section after the hero. */
export function ScrollButton({ t }: { t: T }) {
  return (
    <button data-scroll="main>section:nth-of-type(2)" className="svg-container cursor-pointer group flex-center relative max-md:hidden translate-y-45">
      <div className="absolute-center flex-center flex-col gap-6">
        <svg className="group" xmlns="http://www.w3.org/2000/svg" width="21" height="34" viewBox="0 0 21 34" fill="none">
          <rect className="md:opacity-25 md:group-hover:opacity-100 duration-500" x="0.373407" y="0.373407" width="19.5665" height="32.7104" rx="9.78325" stroke="white" strokeWidth="0.746813" />
          <path className="md:group-hover:translate-y-5 duration-500" d="M10.1641 8.96094L10.1641 13.7405" stroke="white" strokeWidth="2.3898" strokeLinecap="round" />
        </svg>
        <span className="text-[14px] text-white font-light">{t('Kaydır ve Keşfet')}</span>
      </div>
      <svg width="434" height="217" viewBox="0 0 434 217" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M 0.5 216.606 A 216.106 216.106 0 0 1 433.213 216.606" stroke="white" strokeWidth="1" fill="none" opacity="0.15" />
        <path
          className="arc-path [stroke-dasharray:680] [stroke-dashoffset:680] [transition:stroke-dashoffset_1.4s_cubic-bezier(0.4,0,0.2,1)] group-hover:[stroke-dashoffset:0]"
          d="M 0.5 216.606 A 216.106 216.106 0 0 1 433.213 216.606"
          stroke="white"
          strokeWidth="1"
          fill="none"
          strokeLinecap="round"
        />
      </svg>
    </button>
  )
}
