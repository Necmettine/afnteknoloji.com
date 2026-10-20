/**
 * The agency signature in the footer's bottom bar and on the contact page (was Penta Yazılım's
 * penta-logo partial). Plain text in the bar's own colours, so it sits on the dark ground the
 * way the old logo did.
 */
export function AgencyCredit() {
  return (
    <a
      href="https://www.afnteknoloji.com"
      target="_blank"
      rel="noopener"
      title="Web Tasarım - AFN Teknoloji"
      className="text-from-14 text-to-16 text-white/65 hover:text-white duration-300 whitespace-nowrap"
    >
      Web Tasarım · <strong className="font-semibold text-white">AFN Teknoloji</strong>
    </a>
  )
}
