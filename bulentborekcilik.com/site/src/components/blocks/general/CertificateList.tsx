import { isMediaDoc, mediaUrl } from '@/components/ui/Media'
import { payload } from '@/lib/payload'
import type { Category, Certificate } from '@/payload-types'

import type { BlockProps } from '../types'
import { CertificateListClient, type ListCertificate } from './CertificateListClient'
import { reveal } from './shared'

const idOf = (v: number | Category | string) => (typeof v === 'object' ? v.id : Number(v))

/**
 * Port of components/page-blocks/general/certificate-list.blade.php + the Livewire
 * corporate.certificate-list (app/Livewire/Corporate/CertificateList.php). The server loads the
 * block's certificates once; the client part does the pills, the search and "DAHA FAZLA"
 * (6 at a time) with the same ?category= and ?q= parameters.
 */
export async function CertificateList({ block, ctx }: BlockProps<'generalCertificateList'>) {
  const { locale, t } = ctx
  const categoryIds = (block.category_ids ?? []).map(idOf).filter((id) => Number.isFinite(id))
  const p = await payload()
  const [categoryRes, certificateRes] = await Promise.all([
    p.find({
      collection: 'categories',
      locale,
      where: { and: [{ type: { equals: 'certificate' } }, ...(categoryIds.length ? [{ id: { in: categoryIds } }] : [])] },
      sort: '_order',
      pagination: false,
      depth: 0,
    }),
    p.find({
      collection: 'certificates',
      locale,
      where: categoryIds.length ? { categories: { in: categoryIds } } : {},
      sort: '_order',
      pagination: false,
      depth: 1,
    }),
  ])

  const categories = (categoryRes.docs as Category[]).map((c) => ({ id: c.id, slug: c.slug ?? String(c.id), title: c.title }))
  const certificates: ListCertificate[] = (certificateRes.docs as Certificate[]).map((c) => ({
    id: c.id,
    title: c.title,
    image: isMediaDoc(c.image) ? { ...c.image, folder: null } : null,
    imageUrl: mediaUrl(c.image),
    fileUrl: mediaUrl(c.file),
    categoryIds: (c.categories ?? []).map(idOf),
  }))

  return (
    <section className="certificate-section relative py-from-17 py-to-35 bg-secondary">
      <div className="container max-w-1300 max-sm:px-20">
        <div {...reveal}>
          <CertificateListClient
            locale={locale}
            certificates={certificates}
            categories={categories}
            fallbackMedia={ctx.settings.general?.defaultImage ?? null}
            labels={{
              all: t('Tümü'),
              search: t('Ara'),
              placeholder: t('Sertifikalar arasında arama yap...'),
              empty: t('Aramanıza uygun sertifika bulunamadı.'),
              view: t('Sertifikayı görüntüle'),
              download: t('Sertifikayı indir'),
              more: t('DAHA FAZLA'),
            }}
          />
        </div>
      </div>
    </section>
  )
}
