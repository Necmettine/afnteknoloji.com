import { richTextHtml } from '@/components/ui/RichText'
import type { T } from '@/lib/i18n'
import type { Setting } from '@/payload-types'

import { Notice } from './Notice'

/**
 * Port of ui/popups/gdpr.blade.php: the information notice the footer newsletter form's consent
 * link opens (`popovertarget="gdpr"`), edited per language in Ayarlar > Genel > Bülten Aydınlatma Metni.
 */
export function Gdpr({ settings, t }: { settings: Setting; t: T }) {
  const content = richTextHtml(settings.general?.subscribeNotice)
  if (!content) return null
  return <Notice id="gdpr" content={content} closeLabel={t('Kapat')} />
}
