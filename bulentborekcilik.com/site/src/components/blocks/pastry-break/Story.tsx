import { attrs } from '@/components/ui-post/attrs'
import { Highlight } from '@/components/ui/Highlight'
import { Media } from '@/components/ui/Media'

import type { BlockProps } from '../types'

/** Port of page-blocks/pastry-break/story.blade.php: **text** in eyebrow and content becomes <strong>. */
export function Story({ block, ctx }: BlockProps<'pastryBreakStory'>) {
  const emphasis = (text: string) => <Highlight text={text} render={(part) => <strong>{part}</strong>} />

  return (
    <section className="break-section pt-from-30 pt-to-120 pb-from-20 pb-to-60 relative bg-secondary overflow-clip">
      <div className="container max-sm:px-20 relative">
        {block.image ? (
          <div className="absolute top-0 right-0 pr-30 max-lg:hidden">
            <div className="absolute top-[-10%] right-30 z-5 size-from-30 size-to-40">
              <img className="full-contain" width="40" height="40" src="/assets/image/pastry/pin.webp" alt="" aria-hidden="true" />
            </div>
            <div className="bg-white p-12 -rotate-6 [box-shadow:0_172px_48px_0_rgba(0,0,0,0.00),0_110px_44px_0_rgba(0,0,0,0.01),0_62px_37px_0_rgba(0,0,0,0.05),0_27px_27px_0_rgba(0,0,0,0.09),0_7px_15px_0_rgba(0,0,0,0.10)] pb-45">
              <div className="image w-full max-w-250 h-180">
                <Media media={block.image} fallbackMedia={ctx.settings.general?.defaultImage} alt="" className="full-cover" loading="lazy" />
              </div>
            </div>
          </div>
        ) : null}
        {block.eyebrow ? (
          <div data-animate="toggle once threshold:0.1" {...attrs({ reveal: 'bottom' })} className="wrapper flex-center">
            <div className="flex-center flex-col gap-5 relative">
              <div className="absolute top-[-25%] right-[-15%] max-md:hidden" aria-hidden="true">
                <svg xmlns="http://www.w3.org/2000/svg" width="34" height="34" viewBox="0 0 34 34" fill="none">
                  <path d="M18.8361 28.7178C19.0141 29.4137 20.6 28.9606 25.6006 26.8082C30.8925 24.5264 31.9768 23.8305 31.4913 23.1184C30.8116 22.1474 18.5771 27.585 18.8361 28.7178Z" fill="#F27007" />
                  <path d="M6.9071 6.23938C4.86805 6.91906 4.72236 7.356 4.88418 12.2757C5.04604 17.3572 5.25648 18.2797 6.21125 18.3282C7.94284 18.4091 8.33127 17.0497 8.44453 10.7545C8.52546 6.10994 8.41215 5.73772 6.9071 6.23938Z" fill="#F27007" />
                  <path d="M20.5189 9.49265C19.0463 9.96193 18.6094 10.4313 17.4603 12.7455C14.0781 19.6233 11.1165 24.2679 13.9647 23.2969C15.1299 22.9085 15.8905 21.6947 20.1143 13.7812C22.4285 9.39555 22.4933 8.87769 20.5189 9.49265Z" fill="#F27007" />
                </svg>
              </div>
              <div className="text-[16px] text-black [&_strong]:font-bold md:max-w-155">{emphasis(block.eyebrow)}</div>
            </div>
          </div>
        ) : null}
        {block.content ? (
          <div data-animate="toggle once threshold:0.1" {...attrs({ reveal: 'bottom' })} className="wrapper flex-center pt-from-15 pt-to-45">
            <div className="prose max-sm:[&_h2]:text-[20px]">
              <h2 className="mx-auto text-center [&_strong]:font-secondary [&_strong]:font-normal font-medium [&_strong]:text-primary max-w-800 xl:max-w-1000 2xl:max-w-1150">
                {emphasis(block.content)}
              </h2>
            </div>
          </div>
        ) : null}
        <div className="wrapper pl-from-30 pl-to-120 max-lg:hidden" aria-hidden="true">
          <svg xmlns="http://www.w3.org/2000/svg" width="58" height="74" viewBox="0 0 58 74" fill="none">
            <path
              d="M24.6368 5.70645C24.2178 5.7219 24.0669 5.65633 23.9069 5.69457C13.9242 10.5703 6.78816 18.1025 3.39465 28.7883C2.53104 31.4845 2.38359 34.3484 2.86238 37.215C3.83525 43.3681 8.49529 47.9624 14.6283 48.8679C17.822 49.358 20.9624 49.2681 23.9151 47.7493C24.2547 46.2623 24.5425 44.7708 24.9766 43.3967C25.6955 41.1584 27.0514 39.3947 29.2759 38.4396C30.9077 37.6939 32.4619 37.8306 33.2177 38.7339C34.2098 39.9196 34.082 41.3729 33.3035 42.5075C32.2249 44.0864 30.9482 45.5434 29.6289 46.8919C28.7696 47.7578 27.665 48.4453 26.664 49.1418C27.0289 55.0845 32.3531 58.0634 39.1988 56.2071C39.4791 55.3949 39.7639 54.5307 40.096 53.723C41.4015 50.7518 43.5237 48.5846 46.7279 47.768C47.956 47.4576 49.2649 47.4158 50.2051 48.5969C50.9092 49.4957 50.7814 50.949 49.8247 52.3294C48.2768 54.4948 46.1149 55.9261 43.8158 57.1362C42.9976 57.535 42.1794 57.9338 41.3658 58.2807C41.6031 67.4551 49.1707 74.6066 57.4684 71.6749C57.3572 72.3451 57.3588 72.9206 57.1242 73.2138C56.8332 73.5544 56.2451 73.7119 55.7697 73.7747C51.2931 74.2179 47.2461 73.3389 44.1617 69.8247C41.8331 67.2138 40.3791 64.1568 39.5316 60.7347C39.4172 60.2539 39.3029 59.7731 39.1367 59.2877C39.1413 59.2358 39.0423 59.1748 38.8487 59.0008C38.3779 59.0117 37.808 58.9616 37.229 59.0153C30.1911 59.4948 26.729 57.3073 24.0876 50.5367C23.4477 50.6897 22.7041 50.8335 22.0078 51.0338C17.9001 52.0325 13.9018 51.7855 9.97962 50.0806C3.59194 47.322 -0.158622 41.2908 0.00506206 34.0869C0.0883881 30.1713 1.09054 26.4934 2.80884 22.9831C6.99951 14.5119 13.2017 8.10067 21.9915 4.32307C22.4288 4.09999 22.9133 3.93339 23.3505 3.71032C23.4069 3.66296 23.4679 3.56371 23.6507 3.26595C21.9258 2.69581 20.2543 2.70573 18.5873 2.66374C16.9768 2.5744 15.3053 2.58431 13.5347 2.53321C13.8088 1.19736 14.5798 0.74211 15.4879 0.508137C16.5514 0.287832 17.624 -0.0362891 18.6647 0.00293304C21.4714 0.145155 24.3253 0.343835 27.161 0.75014C29.3749 1.10176 29.8916 2.35026 28.7475 4.08035C26.2857 7.73448 23.772 11.3841 21.2584 15.0336C20.8409 15.6246 20.329 16.1026 19.6953 16.7792C18.8114 15.5507 19.2988 14.7567 19.73 14.01C21.427 11.3348 22.9687 8.6458 24.6368 5.70645ZM48.514 50.0173C44.8983 50.1701 42.4698 52.258 42.0313 55.4624C44.5514 54.1148 46.9541 52.9139 48.514 50.0173ZM31.711 40.4321C28.5905 40.89 26.9573 42.8386 26.9897 46.0321C29.1044 44.5443 30.951 43.1375 31.711 40.4321Z"
              fill="#3A3C3F"
            />
          </svg>
        </div>
      </div>
    </section>
  )
}
