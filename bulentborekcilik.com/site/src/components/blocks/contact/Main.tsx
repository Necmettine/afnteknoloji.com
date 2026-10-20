import { Fragment } from 'react'

import { SiteForm } from '@/components/forms/SiteForm'
import { Highlight } from '@/components/ui/Highlight'

import type { BlockProps } from '../types'
import { filled, pageHeroData, reveal } from '../general/shared'
import { AgencyCredit } from '@/components/site/chrome/AgencyCredit'

const APP_NAME = 'Bülent Börekçilik'

const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;').replace(/'/g, '&#039;')

/**
 * The marker Leaflet places on the location (src/legacy/config/map.js reads the template's
 * innerHTML): the prototype's pulsing dot and directions button. Printed as raw HTML because
 * React cannot hydrate children inside a <template>.
 */
function markerHtml(mapsUrl: string | null, directions: string): string {
  const link = mapsUrl ? ` href="${esc(mapsUrl)}" target="_blank" rel="noopener"` : ''
  const button = mapsUrl
    ? `<div class="relative block cursor-pointer group/button bg-white border-2 border-white md:hover:border-primary duration-500 z-10 w-full rounded-full max-md:px-20 overflow-hidden isolate gap-from-12 gap-to-24 max-md:w-fit">
<div class="flex-center gap-from-14 gap-to-26 rounded-full h-30 max-md:h-50 max-sm:h-45 px-18 transform transition-all duration-350 ease-gsap-power2-in-out md:group-hover/button:-translate-y-full">
<span class="text-from-14 text-to-20 text-black font-medium md:group-hover/button:-translate-y-full delay-200 duration-200">${esc(directions)}</span>
</div>
<div class="absolute inset-0 flex-center gap-from-14 gap-to-26 rounded-full transform bg-primary translate-y-[120%] max-md:hidden transition-all md:group-hover/button:ease-gsap-power2-in-out duration-350 group-hover/button:translate-y-0" aria-hidden="true">
<span class="text-from-14 text-to-20 text-white font-medium translate-y-[120%] md:group-hover/button:translate-y-0 delay-200 duration-200">${esc(directions)}</span>
</div>
</div>`
    : ''
  return `<a${link} class="group/i absolute-center flex-center gap-12 z-10 w-max">
<svg class="animate-[ripple_2s_infinite]" xmlns="http://www.w3.org/2000/svg" width="58" height="58" viewBox="0 0 58 58" fill="none" aria-hidden="true">
<circle opacity="0.15" cx="29" cy="29" r="29" fill="#F27007" />
<circle opacity="0.5" cx="29" cy="29" r="16" fill="#F27007" />
<circle cx="29" cy="29" r="8" fill="#F27007" />
</svg>
${button}
</a>`
}

/** Port of components/page-blocks/contact/main.blade.php (contact.html) + MainBlock::renderData(). */
export function Main({ block, ctx }: BlockProps<'contactMain'>) {
  const { t, settings } = ctx
  const { title, trail } = pageHeroData(block.title, ctx)
  // The breadcrumb ends with the page's name ("İletişim"), not the heading ("İletişime Geç").
  if (trail.length > 1 && filled(ctx.page?.title)) trail[trail.length - 1] = { ...trail[trail.length - 1], title: ctx.page.title }

  const general = settings.general ?? {}
  const labels = general.footer ?? {}
  const phone = general.phone || null
  const email = general.email || null
  const address = general.address || null
  const mapsUrl = general.mapsUrl || null
  const lat = general.mapLatitude
  const lng = general.mapLongitude

  const contacts = [
    phone && { icon: 'icon-headset', title: labels.phoneLabel, value: phone, url: 'tel:' + phone.replace(/[^\d+]/g, ''), size: 'text-from-20 text-to-32' },
    email && { icon: 'icon-arroba', title: labels.emailLabel, value: email, url: 'mailto:' + email, size: 'text-from-20 text-to-32' },
    address && { icon: 'icon-map', title: labels.addressLabel, value: address, url: mapsUrl, size: 'text-from-18 text-to-18' },
  ].filter((c): c is { icon: string; title: string | null | undefined; value: string; url: string | null; size: string } => Boolean(c))

  // This page's icon font set: the "-2" glyphs, except Facebook's.
  const socials = (settings.social?.accounts ?? [])
    .filter((account) => filled(account.url))
    .map((account) => {
      const platform = account.platform ?? ''
      return {
        url: account.url,
        label: platform.replace(/-/g, ' ').replace(/\b\p{L}/gu, (c) => c.toUpperCase()),
        icon: platform === 'facebook' ? 'icon-facebook' : platform === 'twitter-x' || (platform as string) === 'twitter' ? 'icon-x-2' : `icon-${platform}-2`,
      }
    })

  const copyright = t('Copyright © :year :name', { year: new Date().getFullYear(), name: APP_NAME })

  return (
    <section className="relative lg:grid lg:min-h-[max(100svh,900px)] overflow-x-clip bg-[#1E1E1E]">
      <div className="container h-full max-md:px-0 pt-95 max-sm:pt-76">
        <div className="wrapper grid grid-cols-[1.2fr_1fr_1fr] items-center gap-from-20 gap-to-50 h-full pt-30 max-lg:grid-cols-1 max-md:flex max-md:flex-col max-md:items-start max-lg:pt-20 max-md:gap-y-20">
          <div className="max-lg:order-1 max-lg:w-full max-lg:border-b max-lg:border-white/10 max-lg:pb-20">
            <div className="wrapper flex-col gap-from-12 gap-to-2 flex w-full items-start justify-center text-center lg:translate-y-[45%] relative z-2 max-md:px-30 max-sm:px-20">
              {trail.length > 1 && (
                <nav aria-label={t('Sayfa yolu')} {...reveal} className="wrapper-location relative z-20 flex flex-wrap items-center justify-center gap-10">
                  {trail.map((crumb, i) => (
                    <Fragment key={i}>
                      {i > 0 && <span className="icon-arrow-right flex-center text-from-12 text-to-16 text-white/30" aria-hidden="true"></span>}
                      <a href={crumb.url} aria-current={i === trail.length - 1 ? 'page' : undefined} className="text-from-14 text-to-16 text-white/50 md:hover:text-white duration-500">
                        {crumb.title}
                      </a>
                    </Fragment>
                  ))}
                </nav>
              )}
              {filled(title) && (
                <h1 className="split md:opacity-0 text-from-30 text-to-100 md:max-w-600 leading-[1.2] italic font-secondary text-white tracking-[-4px] max-2xl:tracking-[-3px] max-xl:tracking-[-2px] max-lg:tracking-[-1px] max-md:tracking-[-0.5px]">
                  {title}
                </h1>
              )}
            </div>
            {filled(lat) && filled(lng) && (
              <div className="relative max-lg:hidden">
                {/* The prototype's map picture was 809x656. `isolate` keeps Leaflet's pane z-indexes under the title; the fade to the page ground (z-500) sits above the map tiles and below the marker (600). */}
                <div className="image w-full aspect-[809/656] relative isolate before:absolute-full before:z-500 before:pointer-events-none before:[background:radial-gradient(50%_50%_at_50%_50%,rgba(30,30,30,0.00)_0%,#1E1E1E_100%)]">
                  <template data-map-marker="" dangerouslySetInnerHTML={{ __html: markerHtml(mapsUrl, t('Yol Tarifi')) }} />
                  <div className="map size-full bg-[#1E1E1E]" data-lat={String(lat)} data-lng={String(lng)}></div>
                </div>
              </div>
            )}
          </div>
          <div {...reveal} className="bg-white/3 min-[1024px]:rounded-[10px] p-from-15 p-to-30 max-md:px-30 max-sm:px-20 max-lg:order-3 max-md:w-full max-md:-mb-20">
            {(filled(block.form_eyebrow) || filled(block.form_title)) && (
              <div className="flex flex-col items-start w-full gap-10 pb-12">
                {filled(block.form_eyebrow) && <div className="text-[12px] text-primary font-semibold uppercase tracking-[0.6px]">{block.form_eyebrow}</div>}
                {filled(block.form_title) && (
                  <div className="text-from-20 text-to-28 text-white [&_strong]:text-white/40 italic font-secondary [&_strong]:font-normal tracking-[-0.3px] md:max-w-300">
                    <Highlight text={block.form_title} render={(part) => <strong>{part}</strong>} />
                  </div>
                )}
              </div>
            )}
            {block.form_id ? <SiteForm form={block.form_id} locale={ctx.locale} variant="contact" /> : null}
          </div>
          <div {...reveal} className="flex flex-col items-start gap-from-20 gap-to-60 pl-from-12 pl-to-20 max-md:w-full max-md:px-30 max-sm:px-20 max-lg:order-2">
            <div className="flex flex-col items-start gap-from-16 gap-to-40">
              {contacts.map((contact) => (
                <a
                  key={contact.icon}
                  href={contact.url || undefined}
                  {...(contact.icon === 'icon-map' ? { target: '_blank', rel: 'noopener' } : {})}
                  className="group/li flex items-start gap-from-12 gap-to-20"
                >
                  <i className={`${contact.icon} flex-center text-white/30 md:group-hover/li:text-primary duration-400 text-from-20 text-to-32`} aria-hidden="true"></i>
                  <div className="flex items-start flex-col gap-5">
                    {filled(contact.title) && <span className="text-from-14 text-to-18 text-white/40 md:group-hover/li:text-white duration-400">{contact.title}</span>}
                    <div className="relative isolate block overflow-hidden">
                      <span className={`${contact.size} block leading-[1.2] font-medium text-white transition-transform ease-gsap-power2-in-out duration-400 md:group-hover/li:-translate-y-full`}>{contact.value}</span>
                      <span
                        className={`${contact.size} absolute top-0 left-0 block translate-y-full leading-[1.2] font-medium md:group-hover/li:ease-gsap-power2-in-out text-primary transition-transform duration-400 md:group-hover/li:translate-y-0`}
                        aria-hidden="true"
                      >
                        {contact.value}
                      </span>
                    </div>
                  </div>
                </a>
              ))}
              {mapsUrl && (
                <a
                  href={mapsUrl}
                  target="_blank"
                  rel="noopener"
                  className="relative lg:hidden flex-center cursor-pointer group/button h-50 bg-primary border-3 border-black/10 z-10 w-fit rounded-full max-lg:px-20 overflow-hidden isolate gap-from-12 gap-to-24 max-md:w-fit"
                >
                  <div className="flex-center gap-from-14 gap-to-26 rounded-full  transform transition-all duration-350 ease-gsap-power2-in-out md:group-hover/button:-translate-y-full">
                    <span className="text-from-14 text-to-16 text-white font-bold md:group-hover/button:-translate-y-full delay-200 duration-200">{t('Yol Tarifi Al')}</span>
                  </div>
                  <div
                    className="absolute inset-0 flex-center gap-from-14 gap-to-26 rounded-full transform bg-white translate-y-[120%] max-md:hidden transition-all md:group-hover/button:ease-gsap-power2-in-out duration-350 group-hover/button:translate-y-0"
                    aria-hidden="true"
                  >
                    <span className="text-from-14 text-to-16 text-primary font-bold translate-y-[120%] md:group-hover/button:translate-y-0 delay-200 duration-200">{t('Yol Tarifi Al')}</span>
                  </div>
                </a>
              )}
            </div>
            {socials.length > 0 && (
              <div className="flex flex-col items-start gap-10">
                <div className="text-from-16 text-to-18 text-white/40">{t('Sosyal Medya’da Biz')}</div>
                <ul className="flex items-center gap-from-10 gap-to-15">
                  {socials.map((social, i) => (
                    <li key={i} className="relative group/i">
                      <div className="absolute-center size-full bg-primary scale-0 md:group-hover/i:scale-[1.25] md:group-hover/i:ease-gsap-power2-in-out duration-400 rounded-full"></div>
                      <a
                        href={social.url}
                        target="_blank"
                        rel="noopener"
                        title={social.label}
                        aria-label={social.label}
                        className={`${social.icon} flex-center text-from-18 text-to-26 relative z-2 p-4 text-[#687C89]/50 md:group-hover/i:text-white duration-400`}
                      ></a>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
          <div className="lg:col-span-3 py-from-15 py-to-30 max-lg:hidden relative before:absolute before:top-0 before:left-1/2 before:-translate-x-1/2 before:w-screen before:h-1 before:bg-white/10 before:pointer-events-none">
            <div className="flex-between">
              <div className="text-from-16 text-to-18 text-white/50">{copyright}</div>
              <div>
                <AgencyCredit />
              </div>
            </div>
          </div>

          <div className="lg:hidden max-lg:order-5 py-from-15 py-to-30 relative border-t border-white/10 w-full">
            <div className="flex-between max-md:flex-center max-md:flex-col max-md:gap-15 w-full">
              <div className="text-from-16 text-to-18 text-white/50">{copyright}</div>
              <div>
                <AgencyCredit />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
