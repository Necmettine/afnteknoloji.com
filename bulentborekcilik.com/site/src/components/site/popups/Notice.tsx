/**
 * Port of ui/popups/notice.blade.php: a single information notice popover, opened via
 * popovertarget="{id}". Used by the footer newsletter form (id "gdpr") and by the form consent
 * fields with their own notice text. No hooks, so it renders inside client forms too.
 */
export function Notice({ id, content, closeLabel }: { id: string; content: string; closeLabel: string }) {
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

        <article className="prose prose-legal relative z-5 block w-full" dangerouslySetInnerHTML={{ __html: content }} />
      </div>
    </dialog>
  )
}
