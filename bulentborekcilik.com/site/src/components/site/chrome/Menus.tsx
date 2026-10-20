import type { T } from '@/lib/i18n'

import { hrefOf, type MenuItem } from './shared'

/**
 * Port of menu/header.blade.php: the desktop menu on either side of the logo; `side="right"`
 * switches to the right-hand list's classes. An item with children opens a hover dropdown.
 */
export function HeaderMenu({ items, side = 'left' }: { items: MenuItem[]; side?: 'left' | 'right' }) {
  const isRight = side === 'right'
  return (
    <>
      {items.map((item, i) => {
        const hasChildren = item.children.length > 0
        const liClass = ['group/menu cursor-pointer', isRight ? 'max-lg:w-full max-lg:border-b max-lg:border-white/10' : '', hasChildren ? 'relative' : '']
          .filter(Boolean)
          .join(' ')
        return (
          <li key={i} className={liClass}>
            {hasChildren ? (
              <>
                <div className={`flex items-center gap-6 py-30${isRight ? ' max-lg:p-[15px_30px] max-sm:px-20 max-lg:justify-between' : ''}`}>
                  <div className="relative isolate block overflow-hidden">
                    <span className="text-[14px] block leading-tight font-medium text-white transition-transform ease-gsap-power2-in-out duration-400 md:group-hover/menu:-translate-y-full"> {item.title} </span>
                    <span className="text-[14px] absolute top-0 left-0 block translate-y-full leading-tight font-medium md:group-hover/menu:ease-gsap-power2-in-out text-primary transition-transform duration-400 md:group-hover/menu:translate-y-0" aria-hidden="true"> {item.title} </span>
                  </div>
                  <i className="icon-chevron-down flex-center text-white lg:group-hover/menu:text-primary text-[8px] lg:group-hover/menu:rotate-180 duration-500" aria-hidden="true"></i>
                </div>
                <div
                  className={`absolute top-full left-0 bg-[#1E1E1E] before:absolute before:-top-30 before:left-0 before:w-full before:h-30 before:bg-transparent rounded-[14px] min-w-xs p-from-12 p-to-20 border border-white/10 mt-20 ${isRight ? 'lg:opacity-0 lg:pointer-events-none lg:group-hover/menu:opacity-100 lg:group-hover/menu:pointer-events-auto' : 'md:opacity-0 md:pointer-events-none md:group-hover/menu:opacity-100 md:group-hover/menu:pointer-events-auto'} duration-500`}
                >
                  <div className="absolute left-[8%] bottom-full flex items-end lg:group-[&.on-left]/s:left-8 lg:group-[&.on-left]/s:translate-x-0 max-lg:hidden" aria-hidden="true">
                    <div className="relative w-24 h-18">
                      <div className="absolute inset-0 bg-white/10 border-b border-[#1E1E1E] [clip-path:polygon(50%_0%,0%_100%,100%_100%)]"></div>
                      <div className="absolute inset-1 bg-[#1E1E1E] [clip-path:polygon(50%_0%,0%_100%,100%_100%)]"></div>
                    </div>
                  </div>
                  <div className="flex flex-col items-start w-full">
                    {item.children.map((child, j) => (
                      <a
                        key={j}
                        href={hrefOf(child)}
                        target={child.target}
                        className={`group/li flex-between gap-from-12 gap-to-24 w-full py-12 px-15 ${isRight ? 'border-b border-white/10 md:hover:bg-primary duration-500 rounded-[5px]' : 'rounded-[5px] border-b border-white/10 md:hover:bg-primary duration-500'}`}
                      >
                        <div className="relative isolate block overflow-hidden">
                          <span className="text-[16px] block leading-tight font-medium text-white transition-transform ease-gsap-power2-in-out duration-400 md:group-hover/li:-translate-y-full"> {child.title} </span>
                          <span className="text-[16px] absolute top-0 left-0 block translate-y-full leading-tight font-medium md:group-hover/li:ease-gsap-power2-in-out text-white transition-transform duration-400 md:group-hover/li:translate-y-0" aria-hidden="true"> {child.title} </span>
                        </div>
                        <img className="size-25 object-contain object-center opacity-0 md:group-hover/li:opacity-100 duration-500" src="/assets/image/franch/icon.webp" alt="" aria-hidden="true" loading="lazy" width="25" height="25" />
                      </a>
                    ))}
                  </div>
                </div>
              </>
            ) : (
              <a href={hrefOf(item)} target={item.target} className="py-30 block">
                <div className="group/menu relative isolate block overflow-hidden">
                  <span className="text-[14px] block leading-tight font-medium text-white transition-transform ease-gsap-power2-in-out duration-400 md:group-hover/menu:-translate-y-full"> {item.title} </span>
                  <span className="text-[14px] absolute top-0 left-0 block translate-y-full leading-tight font-medium md:group-hover/menu:ease-gsap-power2-in-out text-primary transition-transform duration-400 md:group-hover/menu:translate-y-0" aria-hidden="true"> {item.title} </span>
                </div>
              </a>
            )}
          </li>
        )
      })}
    </>
  )
}

/**
 * Port of menu/header-mobile.blade.php: the mobile drawer's accordion items. `prefix` keeps each
 * accordion's click-trigger id unique across the left and right menus.
 */
export function HeaderMobileMenu({ items, prefix = 'm', t }: { items: MenuItem[]; prefix?: string; t: T }) {
  return (
    <>
      {items.map((item, i) => {
        const hasChildren = item.children.length > 0
        const triggerId = `mobil-menu-${prefix}-${i}`
        return (
          <li key={i} className={`group/menu cursor-pointer w-full border-b border-white/10 first-of-type:border-none${hasChildren ? ' relative' : ''}`}>
            {hasChildren ? (
              <>
                <div
                  data-click-trigger={triggerId}
                  data-click-group="mobil-menu"
                  data-click-args="self target group"
                  role="button"
                  aria-label={t(':title alt menüsünü aç', { title: item.title })}
                  className="group/i flex items-center gap-6 p-[15px_30px] max-sm:px-20 justify-between border-b border-white/10"
                >
                  <span className="text-[14px] max-lg:text-[16px] text-white font-medium">{item.title}</span>
                  <i className="icon-chevron-down flex-center text-white text-[8px] group-toggle/i:rotate-180 duration-500" aria-hidden="true"></i>
                </div>
                <div data-click-target={triggerId} data-click-group="mobil-menu" className="grid grid-rows-[0fr] toggle:grid-rows-[1fr] duration-500">
                  <div className="overflow-hidden">
                    <div className="bg-[#1E1E1E]">
                      <div className="flex flex-col items-start w-full">
                        {item.children.map((child, j) => (
                          <a key={j} href={hrefOf(child)} target={child.target} className="flex-between gap-from-12 gap-to-24 w-full py-12 border-b border-white/10 px-30 max-sm:px-20">
                            <span className="text-[16px] max-lg:text-[14px] pl-10 text-white font-medium">{child.title}</span>
                          </a>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </>
            ) : (
              <a href={hrefOf(item)} target={item.target} className="text-[14px] max-lg:text-[16px] text-white font-medium p-[15px_30px] max-sm:px-20 block">
                {item.title}
              </a>
            )}
          </li>
        )
      })}
    </>
  )
}

/** Port of menu/footer.blade.php: one level, two columns. */
export function FooterMenu({ items }: { items: MenuItem[] }) {
  return (
    <ul className="grid grid-cols-2 gap-from-12 gap-to-24 max-md:w-full max-md:grid-cols-1 max-md:flex max-md:flex-wrap">
      {items.map((item, i) => (
        <li key={i}>
          <a href={hrefOf(item)} target={item.target} className="group/menu relative isolate block overflow-hidden">
            <span className="text-from-18 text-to-35 block font-secondary italic leading-tight font-medium text-white/30 transition-transform ease-gsap-power2-in-out duration-400 md:group-hover/menu:-translate-y-full"> {item.title} </span>
            <span className="text-from-18 text-to-35 absolute font-secondary italic top-0 left-0 block translate-y-full leading-tight font-medium md:group-hover/menu:ease-gsap-power2-in-out text-white transition-transform duration-400 md:group-hover/menu:translate-y-0" aria-hidden="true"> {item.title} </span>
          </a>
        </li>
      ))}
    </ul>
  )
}

/** Port of menu/law.blade.php: the legal links drawn as pills under the footer's campaign card. */
export function LawMenu({ items }: { items: MenuItem[] }) {
  return (
    <div className="flex items-center gap-10 flex-wrap">
      {items.map((item, i) => (
        <a
          key={i}
          href={hrefOf(item)}
          target={item.target}
          className="text-[14px] text-white/65 font-medium bg-[#343434] md:hover:bg-primary md:hover:text-white duration-500 rounded-full flex-center h-45 max-md:h-40 max-sm:h-35 px-18 max-lg:px-20 max-md:px-15 max-sm:px-10"
        >
          {item.title}
        </a>
      ))}
    </div>
  )
}
