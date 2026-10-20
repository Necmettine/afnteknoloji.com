import { honeypot } from '@/components/forms/guard'
import { SiteForm } from '@/components/forms/SiteForm'
import { translator, type Locale } from '@/lib/i18n'
import type { Page, Setting } from '@/payload-types'

import { SubscribeForm } from '../forms/SubscribeForm'
import { FooterMenu, LawMenu } from './Menus'
import { AgencyCredit } from './AgencyCredit'
import { APP_NAME, homeUrl, type Menus } from './shared'

/** The icon font names X `icon-x`; every other platform matches its key. */
const socialIcon = (platform: string) => `icon-${platform === 'twitter' || platform === 'twitter-x' ? 'x' : platform}`
/** str($platform)->replace('-', ' ')->title() */
const socialLabel = (platform: string) => platform.replace(/-/g, ' ').replace(/\b\w/g, (c) => c.toUpperCase())

type Props = { locale: Locale; page: Page | null; settings: Setting; menus: Menus }

/** Port of layouts/app/footer.blade.php. */
export async function Footer({ locale, page, settings, menus }: Props) {
  const t = translator(locale)
  const general = settings.general ?? {}
  const labels = general.footer ?? {}

  const phone = general.phone
  const email = general.email
  const contacts = [
    phone ? { title: labels.phoneLabel, value: phone, url: `tel:${phone.replace(/[^\d+]/g, '')}` } : null,
    email ? { title: labels.emailLabel, value: email, url: `mailto:${email}` } : null,
  ].filter((c) => c !== null)

  const campaign = general.campaign ?? {}
  const showCampaign = Boolean(campaign.enabled) && Boolean(campaign.title)
  const endsAt = campaign.endsAt ? new Date(campaign.endsAt).toISOString() : null

  const socials = (settings.social?.accounts ?? [])
    .filter((a) => a.url)
    .map((a) => ({ url: a.url, label: socialLabel(a.platform ?? ''), icon: socialIcon(a.platform ?? '') }))

  return (
    <footer id="footer" className="group/footer relative z-10 block w-full">
      <div className={`w-full h-15 bg-primary${page?.placeholder === 'production-facilities' ? ' max-lg:hidden' : ''}`}></div>
      <div className="bg-[#151515]">
        <div className="container flex-center max-sm:px-20 gap-15">
          <div className="w-full h-1 bg-white/30 max-md:hidden"></div>
          <a href={homeUrl(locale)} title={t('Anasayfaya Git')} className="image w-full h-85 md:min-w-600 md:-translate-y-5">
            <img className="full-contain" width="618" height="85" src="/assets/image/logo/logo-3.webp" alt={APP_NAME} loading="lazy" />
          </a>
          <div className="w-full h-1 bg-white/30 max-md:hidden"></div>
        </div>
      </div>
      <div className="bg-[#1E1E1E]">
        <div className="container max-sm:px-20">
          <div className="wrapper grid grid-cols-[minmax(0,1fr)_minmax(0,1.2fr)_minmax(0,1fr)] max-lg:grid-cols-3 max-md:grid-cols-1">
            <div className="flex flex-col items-start justify-between w-full gap-from-15 gap-to-60 py-from-20 py-to-60 border-r border-white/10 max-md:border-b max-md:border-r-0 pr-from-15 pr-to-30 max-md:px-0">
              {contacts.length > 0 && (
                <div className="flex flex-col items-start gap-from-15 gap-to-30">
                  {contacts.map((contact) => (
                    <a key={contact.url} href={contact.url} className="group/li flex flex-col items-start gap-12 w-full">
                      <div className="flex items-center gap-from-12 gap-to-20">
                        <i className="icon-headset flex-center text-white/30 md:group-hover/li:text-primary duration-400 text-from-20 text-to-32" aria-hidden="true"></i>
                        <span className="text-from-14 text-to-18 text-white/65 md:group-hover/li:text-white duration-400">{contact.title}</span>
                      </div>
                      <div className="relative isolate block overflow-hidden">
                        <span className="text-from-16 text-to-28 max-md:text-[22px] block leading-[1.2] font-medium text-white transition-transform ease-gsap-power2-in-out duration-400 md:group-hover/li:-translate-y-full"> {contact.value} </span>
                        <span className="text-from-16 text-to-28 max-md:text-[22px] absolute top-0 left-0 block translate-y-full leading-[1.2] font-medium md:group-hover/li:ease-gsap-power2-in-out text-primary transition-transform duration-400 md:group-hover/li:translate-y-0" aria-hidden="true"> {contact.value} </span>
                      </div>
                    </a>
                  ))}
                </div>
              )}
              {showCampaign && (
                <div className="lg:max-w-345 bg-[#D9D9D9]/3 border border-white/10 rounded-xl relative pt-from-30 pt-to-38 pb-30 pl-28 max-lg:pl-15 pr-110 max-lg:w-fit max-md:pr-16 max-md:w-full max-md:mt-15 w-full">
                  {campaign.badge && (
                    <div className="absolute left-1/2 top-0 -translate-x-1/2 -translate-y-1/2 bg-primary px-20 py-6 border-2 border-black/10 rounded-full text-[14px] font-bold italic text-white">{campaign.badge}</div>
                  )}
                  <div className="mb-4.5 relative z-2" {...(endsAt ? { 'data-countdown': endsAt, 'data-countdown-end-text': campaign.endText ?? '' } : {})}>
                    <p className="text-from-16 text-to-18 font-semibold text-white mb-1.5" data-countdown-text="">
                      {campaign.title}
                    </p>
                    {endsAt && <p className="text-[14px] font-semibold text-white/60" data-countdown-timer=""></p>}
                  </div>
                  {campaign.offer && (
                    <div className="bg-white/3 py-10 px-16 rounded-full inline-flex items-center gap-10 relative z-2">
                      <svg xmlns="http://www.w3.org/2000/svg" width="21" height="10" viewBox="0 0 21 10" fill="none" aria-hidden="true">
                        <path
                          opacity="0.4"
                          fillRule="evenodd"
                          clipRule="evenodd"
                          d="M3.38729 2.20311C2.9638 2.20311 2.55765 2.36725 2.25819 2.65939L1.92749 2.98204C1.48655 3.41222 0.771647 3.41222 0.330701 2.98204C-0.110234 2.55185 -0.110234 1.85438 0.330701 1.42419L0.661413 1.10156C1.38436 0.396241 2.36488 0 3.38729 0C4.4097 0 5.39021 0.396241 6.11316 1.10156L6.77458 1.74684C7.07404 2.03898 7.48018 2.20311 7.90367 2.20311C8.3272 2.20311 8.73333 2.03898 9.03277 1.74684L9.69419 1.10156C10.4172 0.396241 11.3977 0 12.4201 0C13.4425 0 14.423 0.396241 15.1459 1.10156L15.8073 1.74684C16.1068 2.03898 16.5129 2.20311 16.9364 2.20311C17.36 2.20311 17.7661 2.03898 18.0655 1.74684L18.3962 1.42419C18.8372 0.994012 19.5521 0.994012 19.993 1.42419C20.4339 1.85438 20.4339 2.55185 19.993 2.98204L19.6623 3.30467C18.9393 4.00999 17.9588 4.40623 16.9364 4.40623C15.914 4.40623 14.9335 4.00999 14.2106 3.30467L13.5492 2.65939C13.2497 2.36725 12.8436 2.20311 12.4201 2.20311C11.9965 2.20311 11.5904 2.36725 11.291 2.65939L10.6295 3.30467C9.90658 4.00999 8.92607 4.40623 7.90367 4.40623C6.88127 4.40623 5.90075 4.00999 5.1778 3.30467L4.51638 2.65939C4.21693 2.36725 3.81078 2.20311 3.38729 2.20311ZM3.38729 7.7109C2.9638 7.7109 2.55765 7.87503 2.25819 8.16717L1.92749 8.48981C1.48655 8.91997 0.771647 8.91997 0.330701 8.48981C-0.110234 8.05965 -0.110234 7.36215 0.330701 6.93199L0.661413 6.60934C1.38436 5.90402 2.36488 5.50779 3.38729 5.50779C4.4097 5.50779 5.39021 5.90402 6.11316 6.60934L6.77458 7.25464C7.07404 7.54677 7.48018 7.7109 7.90367 7.7109C8.3272 7.7109 8.73333 7.54677 9.03277 7.25464L9.69419 6.60934C10.4172 5.90402 11.3977 5.50779 12.4201 5.50779C13.4425 5.50779 14.423 5.90402 15.1459 6.60934L15.8073 7.25464C16.1068 7.54677 16.5129 7.7109 16.9364 7.7109C17.36 7.7109 17.7661 7.54677 18.0655 7.25464L18.3962 6.93199C18.8372 6.50183 19.5521 6.50183 19.993 6.93199C20.4339 7.36215 20.4339 8.05965 19.993 8.48981L19.6623 8.81246C18.9393 9.51779 17.9588 9.91402 16.9364 9.91402C15.914 9.91402 14.9335 9.51779 14.2106 8.81246L13.5492 8.16717C13.2497 7.87503 12.8436 7.7109 12.4201 7.7109C11.9965 7.7109 11.5904 7.87503 11.291 8.16717L10.6295 8.81246C9.90658 9.51779 8.92607 9.91402 7.90367 9.91402C6.88127 9.91402 5.90075 9.51779 5.1778 8.81246L4.51638 8.16717C4.21693 7.87503 3.81078 7.7109 3.38729 7.7109Z"
                          fill="white"
                        />
                      </svg>
                      <span className="text-[16px] font-semibold text-white">{campaign.offer}</span>
                    </div>
                  )}
                  {/* Part of the design, not editable content. */}
                  <img src="/assets/image/footer.webp" alt="" aria-hidden="true" loading="lazy" width="183" height="99" className="absolute rounded-br-xl right-0 bottom-0 w-from-130 w-to-183" />
                </div>
              )}
              <nav aria-label={t('Hukuki menü')}>
                <LawMenu items={menus.law} />
              </nav>
            </div>
            <div className="flex flex-col items-start justify-between gap-from-15 gap-to-60 py-from-20 py-to-60 border-r border-white/10 max-md:border-r-0 max-md:border-b px-from-15 px-to-30 max-md:px-0">
              <nav aria-label={t('Alt menü')} className="max-md:w-full max-md:border-b max-md:border-white/10 max-md:pb-20">
                <div className="text-from-16 text-to-18 text-primary pb-from-12 pb-to-22">{t('Menü')}</div>
                <FooterMenu items={menus.footer} />
              </nav>
              <SubscribeForm locale={locale} honeypot={honeypot()} />
              <div className="flex-between gap-from-15 gap-to-30 w-full">
                {socials.length > 0 && (
                  <div className="flex flex-col items-start gap-from-12 gap-to-20">
                    <span className="text-[13px] text-white font-medium">{t('Bizi sosyal medyada takip edin!')}</span>
                    <ul className="flex items-center gap-12">
                      {socials.map((social, i) => (
                        <li key={i}>
                          <a
                            href={social.url}
                            target="_blank"
                            rel="noopener"
                            title={social.label}
                            aria-label={social.label}
                            className={`${social.icon} flex-center text-[14px] text-[#989898] border border-[#989898] md:hover:bg-primary duration-500 md:hover:text-white md:hover:border-primary rounded-full p-10`}
                          ></a>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
                <button
                  type="button"
                  data-scroll-top=""
                  aria-label={t('Başa Dön')}
                  className="max-md:hidden group/button size-from-60 size-to-100 relative flex cursor-pointer items-center justify-center gap-30 duration-500 max-lg:gap-20 max-md:gap-12"
                >
                  <div className="flex-center! pointer-events-none static! translate-x-0 translate-y-0 cursor-pointer after:hidden">
                    <svg className="size-from-60 size-to-100 border-white/20 relative rounded-full border-2 border-solid duration-500" width="62" height="62" viewBox="0 0 80 80" fill="none" aria-hidden="true">
                      <circle cx="40" cy="40" r="39.5"></circle>
                      <circle
                        style={{ strokeDasharray: 251.3, strokeDashoffset: 251.3, strokeWidth: '3px' }}
                        className="outer stroke-primary duration-500 md:group-hover/button:[stroke-dashoffset:0]!"
                        cx="40"
                        cy="40"
                        r="40"
                      ></circle>
                    </svg>
                    <span className="text-from-10 text-to-12 text-white absolute-center size-full flex-center shrink-0">{t('Başa Dön')}</span>
                  </div>
                </button>
              </div>
            </div>
            <div className="pl-from-15 pl-to-30 py-from-20 py-to-60 max-md:px-0">
              <div className="bg-white/3 rounded-[17px] p-from-15 p-to-30">
                <div className="flex flex-col items-start w-full gap-10 py-from-10 py-to-20 max-md:pb-15">
                  {labels.contactEyebrow && (
                    <div className="text-[12px] text-primary font-semibold uppercase tracking-[0.6px] max-md:text-[18px] max-md:font-secondary max-md:font-normal max-md:italic max-md:normal-case max-md:tracking-normal">
                      {labels.contactEyebrow}
                    </div>
                  )}
                  <div className="text-from-20 text-to-24 max-md:text-[18px] text-white [&_strong]:text-white/40 italic font-secondary [&_strong]:font-normal tracking-[-0.4px] md:max-w-300">
                    {labels.contactTitle && <strong>{labels.contactTitle}</strong>} {labels.contactHighlight}
                  </div>
                </div>
                {/* The shared form engine (src/components/forms), same submit route as every other form. */}
                <SiteForm form="contact_footer" locale={locale} variant="dark" />
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="bg-[#1E1E1E] border-t border-white/10 [body:has(.cart-fixed.active)_&]:pb-100">
        <div className="container max-sm:px-20">
          <div className="wrapper flex-between max-md:flex-col max-md:flex-center gap-from-15 gap-to-30 py-from-15 py-to-30 relative">
            <div className="text-from-16 text-to-18 text-white/65 [&_strong]:text-white [&_strong]:font-light font-light">
              <strong>
                © {new Date().getFullYear()} {APP_NAME}
              </strong>{' '}
              - {t('Tüm Hakları Saklıdır.')}
            </div>
            <div className="opacity-30">
              <AgencyCredit />
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}
