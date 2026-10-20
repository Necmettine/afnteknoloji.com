import { attrs } from '../chrome/shared'

/**
 * The <template x-for> body, printed as raw markup: React would otherwise try to hydrate children
 * the browser has moved into the template's content fragment. Copied verbatim from the Blade view.
 */
const TOAST_TEMPLATE = `
        <div
            x-cloak
            x-show="true"
            x-transition:enter="transform ease-out duration-700"
            x-transition:enter-start="translate-x-20 opacity-0"
            x-transition:enter-end="translate-x-0 opacity-100"
            x-transition:leave="transform ease-in duration-500"
            x-transition:leave-start="translate-x-0 opacity-100"
            x-transition:leave-end="translate-x-16 opacity-0"
            class="pointer-events-auto overflow-hidden rounded-[18px] border shadow-[0_16px_50px_rgba(37,42,106,0.2)] ring-1 ring-white"
            :class="toast.type === 'success' ? 'border-[#14A44D]/35 bg-[#F1FAF4]' : 'border-[#DC3545]/35 bg-[#FDF3F4]'"
            :style="\`z-index: \${100 - index}; margin-top: \${index === 0 ? 0 : -90}px; margin-right: \${Math.min(index * 2, 4)}px; opacity: \${1 - (index * 0.04)}\`"
        >
            <div class="p-from-12 p-to-16 flex items-start gap-10 transition-transform duration-300" :style="\`transform: scale(\${1 - (index * 0.01)}) rotate(\${index * -0.25}deg)\`">
                <span class="mt-2 inline-flex h-20 w-20 shrink-0 items-center justify-center rounded-full" :class="toast.type === 'success' ? 'bg-[#14A44D]/12 text-[#14A44D]' : 'bg-[#DC3545]/12 text-[#DC3545]'">
                    <svg x-show="toast.type === 'success'" class="h-12 w-12" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
                        <path fill-rule="evenodd" d="M16.704 5.29a1 1 0 010 1.414l-7.5 7.5a1 1 0 01-1.414 0l-3-3a1 1 0 111.414-1.414l2.293 2.293 6.793-6.793a1 1 0 011.414 0z" clip-rule="evenodd" />
                    </svg>
                    <svg x-show="toast.type === 'error'" class="h-12 w-12" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
                        <path fill-rule="evenodd" d="M18 10A8 8 0 114.07 4.93 8 8 0 0118 10zm-8-4a1 1 0 00-1 1v4a1 1 0 102 0V7a1 1 0 00-1-1zm0 8a1.25 1.25 0 100-2.5A1.25 1.25 0 0010 14z" clip-rule="evenodd" />
                    </svg>
                </span>

                <div class="min-w-0 flex-1">
                    <p class="text-from-14 text-to-16 text-midnight font-semibold leading-tight" x-text="toast.title"></p>
                    <p class="text-from-13 text-to-15 text-midnight/75 mt-6 leading-[150%]" x-text="toast.message"></p>
                </div>

                <button type="button" x-on:click="removeToast(toast.id)" class="text-midnight/50 hover:bg-midnight/5 hover:text-midnight flex h-28 w-28 shrink-0 cursor-pointer items-center justify-center rounded-full transition-colors duration-200" :aria-label="toast.closeLabel">
                    <svg class="h-14 w-14" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
                        <path fill-rule="evenodd" d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z" clip-rule="evenodd" />
                    </svg>
                </button>
            </div>
        </div>
    `

/**
 * Port of ui/popups/toast.blade.php: the toast stack (legacy Alpine `toastNotifications`), fed by
 * window events `form.success` / `form.error` with detail { title, message, closeLabel, duration }.
 */
export function Toast() {
  return (
    <div
      {...attrs({ 'x-data': 'toastNotifications()' })}
      className="pointer-events-none fixed right-[var(--side-space)] top-12 z-[1000] flex w-[min(420px,calc(100vw-24px))] flex-col"
      aria-live="polite"
      aria-atomic="true"
    >
      <template {...attrs({ 'x-for': '(toast, index) in toasts', ':key': 'toast.id' })} dangerouslySetInnerHTML={{ __html: TOAST_TEMPLATE }} />
    </div>
  )
}
