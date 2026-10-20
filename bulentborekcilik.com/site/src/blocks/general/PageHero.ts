import type { Block } from 'payload'

/** general.page-hero — the dark inner-page opening: breadcrumb, title, scroll-down button. */
export const GeneralPageHero: Block = {
  slug: 'generalPageHero',
  interfaceName: 'GeneralPageHeroBlock',
  labels: { singular: 'Genel - Sayfa Başlığı', plural: 'Genel - Sayfa Başlığı' },
  fields: [
    {
      name: 'title',
      label: 'Başlık',
      type: 'text',
      admin: { description: 'Boş bırakılırsa sayfa adı kullanılır.' },
    },
    {
      name: 'animated_line',
      label: 'Animasyonlu çizgi',
      type: 'checkbox',
      defaultValue: false,
      admin: { description: 'Arka plandaki çizgi, Hakkımızda sayfasındaki gibi çizilerek gelir.' },
    },
  ],
}
