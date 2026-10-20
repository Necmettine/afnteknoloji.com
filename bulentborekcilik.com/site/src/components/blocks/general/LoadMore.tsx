/** The "DAHA FAZLA" button of the Livewire lists (wire:click="loadMore"). `size` is the text class pair each list used. */
export function LoadMore({ label, onClick, size }: { label: string; onClick: () => void; size: string }) {
  return (
    <div className="wrapper py-from-20 py-to-60 flex-center">
      <button
        type="button"
        onClick={onClick}
        className="relative block cursor-pointer group/button bg-white border-2 border-primary [box-shadow:2px_2px_0_0_#F27007] z-10 w-fit rounded-full max-md:px-20 overflow-hidden isolate gap-from-12 gap-to-24 max-md:w-fit"
      >
        <div className="flex-center gap-from-14 gap-to-26 rounded-full h-55 max-md:h-50 max-sm:h-45 px-20 transform transition-all duration-350 ease-gsap-power2-in-out md:group-hover/button:-translate-y-full">
          <span className={`${size} text-primary font-medium md:group-hover/button:-translate-y-full delay-200 duration-200`}>{label}</span>
        </div>
        <div
          className="absolute inset-0 flex-center gap-from-14 gap-to-26 rounded-full transform bg-primary translate-y-[120%] max-md:hidden transition-all md:group-hover/button:ease-gsap-power2-in-out duration-350 group-hover/button:translate-y-0"
          aria-hidden="true"
        >
          <span className={`${size} text-white font-medium translate-y-[120%] md:group-hover/button:translate-y-0 delay-200 duration-200`}>{label}</span>
        </div>
      </button>
    </div>
  )
}
