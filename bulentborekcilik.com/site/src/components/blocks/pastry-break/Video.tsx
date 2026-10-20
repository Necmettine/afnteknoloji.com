import { mediaUrl } from '@/components/ui/Media'

import type { BlockProps } from '../types'

/**
 * The view's @push('scripts') module, printed once per page next to the block. It used to run after
 * app.js; here the legacy runtime starts after hydration, so it waits for window.gsap first.
 */
const SCRIPT = `(() => {
  if (window.__pastryVideoInit) return
  window.__pastryVideoInit = true
  let tries = 0
  const ready = () => (window.gsap && window.ScrollTrigger) || ++tries > 200
  const start = () => {
    document.querySelectorAll('[data-pastry-video]').forEach((wrapper) => {
      const video = wrapper.querySelector('video')
      const toggle = wrapper.querySelector('[data-sound-toggle]')

      toggle?.addEventListener('click', () => {
        video.muted = !video.muted
        toggle.setAttribute('aria-pressed', String(!video.muted))
        toggle.querySelector('[data-sound="off"]').classList.toggle('active', video.muted)
        toggle.querySelector('[data-sound="on"]').classList.toggle('active', !video.muted)
      })

      if (window.innerWidth > 1024 && window.gsap) {
        gsap.timeline({
          scrollTrigger: {
            trigger: wrapper,
            start: 'top bottom-=20%',
            end: 'bottom-=30% center+=25%',
            scrub: true,
          },
        })
          .to(wrapper, { scale: 0.85, ease: 'none', transformOrigin: 'center center' }, 0)
          .to(wrapper.querySelector('.video-overlay'), { borderRadius: '20px', ease: 'none' }, 0)
          .to(video, { borderRadius: '20px', ease: 'none' }, 0)
      }
    })
  }
  const wait = () => (ready() ? start() : setTimeout(wait, 50))
  wait()
})()`

/** Port of page-blocks/pastry-break/video.blade.php: the scaling video with a sound toggle and a Fancybox link. */
export function Video({ block, ctx }: BlockProps<'pastryBreakVideo'>) {
  const videoUrl = mediaUrl(block.video)
  if (!videoUrl) return null
  const { t } = ctx

  return (
    <>
      <section className="relative max-lg:py-30 max-md:py-0 max-md:px-30 max-sm:px-20 max-md:rounded-[15px] bg-secondary">
        <div className="max-w-1920 mx-auto">
          <div className="video-scale wrapper relative" data-pastry-video="">
            <button
              type="button"
              data-sound-toggle=""
              aria-label={t('Sesi aç / kapat')}
              aria-pressed="false"
              className="sound-tab absolute bottom-30 right-30 z-20 size-from-45 size-to-60 flex-center bg-[#86471D] rounded-full cursor-pointer"
            >
              <i
                data-sound="off"
                className="icon-sound-down absolute-center opacity-100 visible [&.active]:invisible [&.active]:opacity-0 delay-150 scale-100 [&.active]:scale-0 duration-500 flex-center text-white text-from-18 text-to-20 active"
                aria-hidden="true"
              ></i>
              <i
                data-sound="on"
                className="icon-volume absolute-center opacity-100 visible [&.active]:invisible [&.active]:opacity-0 delay-150 scale-100 [&.active]:scale-0 duration-500 flex-center text-white text-from-18 text-to-20"
                aria-hidden="true"
              ></i>
            </button>
            <div className="video-overlay absolute-full max-md:rounded-[15px] z-2 [background:linear-gradient(0deg,rgba(91,41,0,0.30)_0%,rgba(91,41,0,0.30)_100%)] pointer-events-none"></div>
            <a href={videoUrl} data-fancybox="video" className="absolute-center z-10" aria-label={t('Videoyu izle')}>
              <i className="icon-play flex-center text-white text-from-20 text-to-35 size-from-60 size-to-95 rounded-full bg-white/10 md:hover:bg-primary duration-500 backdrop-blur-md" aria-hidden="true"></i>
            </a>
            <div className="video w-full h-from-350 h-to-800 relative">
              <video className="lazyload full-cover max-md:rounded-[15px]" width={1750} height={800} autoPlay loop muted playsInline data-src={videoUrl}></video>
            </div>
          </div>
        </div>
      </section>
      <script type="module" dangerouslySetInnerHTML={{ __html: SCRIPT }} />
    </>
  )
}
