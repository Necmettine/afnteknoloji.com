/* ---------------- CLICK TRIGGER ---------------- */
function clickTrigger() {
   document.addEventListener('click', (event) => {
      const trigger = event.target.closest('[data-click-trigger]')
      if (!trigger) return

      const triggerId = trigger.getAttribute('data-click-trigger')
      const groupName = trigger.getAttribute('data-click-group')
      const args = (trigger.getAttribute('data-click-args') || '').split(' ')

      const isSelf = args.includes('self')
      const isTarget = args.includes('target')
      const isGroup = args.includes('group')
      const isAlwaysOpen = args.includes('always-open')
      const isBodyLock = args.includes('body-lock')

      const TOGGLE_CLASS = 'toggle'

      if (isGroup && groupName) {
         document.querySelectorAll(`[data-click-group="${groupName}"]`).forEach((el) => {
            if (el !== trigger && el.getAttribute('data-click-trigger') !== triggerId && el.getAttribute('data-click-target') !== triggerId) {
               el.classList.remove(TOGGLE_CLASS)
            }
         })
      }

      if (isSelf) {
         if (isAlwaysOpen) trigger.classList.add(TOGGLE_CLASS)
         else trigger.classList.toggle(TOGGLE_CLASS)
      }

      if (isTarget) {
         document.querySelectorAll(`[data-click-target="${triggerId}"]`).forEach((target) => {
            if (isAlwaysOpen) target.classList.add(TOGGLE_CLASS)
            else target.classList.toggle(TOGGLE_CLASS)
         })
      }

      if (isBodyLock) document.body.classList.toggle('overflow-hidden')
   })
}

/* ---------------- SCROLL TO ---------------- */
function scrollToFeature() {
   document.querySelectorAll('[data-scroll]').forEach((button) => {
      const scrollSettings = button.getAttribute('data-scroll').trim().split(' ')
      let targetSelector = scrollSettings[0]
      let duration = 0
      let easeType = 'linear'
      let offset = 0
      let offsetMode = 'all'
      let center = false

      scrollSettings.slice(1).forEach((param) => {
         const lower = param.toLowerCase()
         if (lower === 'center' || lower === 'c') center = true
         else if (/^[+-]?\d+(m|d)?$/.test(lower)) {
            offset = parseInt(lower, 10)
            if (lower.endsWith('m')) offsetMode = 'mobile'
            else if (lower.endsWith('d')) offsetMode = 'desktop'
         } else if (/^\d+(\.\d+)?s$/.test(lower)) duration = parseFloat(lower) * 1000
         else if (/^\d+ms$/.test(lower)) duration = parseFloat(lower)
         else if (!isNaN(parseFloat(lower))) duration = parseFloat(lower) * 1000
         else if (['linear'].includes(lower)) easeType = 'linear'
      })

      const easeFunctions = {
         linear: (t) => t,
         easeInOutCubic: (t) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2),
      }

      const ease = easeFunctions[easeType] || easeFunctions.linear

      const getTargetElement = () => {
         if (targetSelector === 'next') {
            const currentSection = button.closest('section')
            return currentSection?.nextElementSibling || null
         } else {
            try {
               return document.querySelector(targetSelector)
            } catch (e) {
               return null
            }
         }
      }

      button.addEventListener('click', () => {
         const targetElement = getTargetElement()
         if (!targetElement) return

         const viewportHeight = window.innerHeight
         const elementRect = targetElement.getBoundingClientRect()
         let targetY = elementRect.top + window.scrollY

         if (center) targetY -= viewportHeight / 2 - elementRect.height / 2

         const isMobile = window.innerWidth <= 768
         if (offsetMode === 'all' || (offsetMode === 'mobile' && isMobile) || (offsetMode === 'desktop' && !isMobile)) {
            targetY += offset
         }

         // Lenis owns the page scroll on desktop: a plain window.scrollTo fights its own animation
         // and stops short. Without a duration there is nothing to animate by hand either.
         if (window.lenis) {
            window.lenis.scrollTo(targetY, duration ? { duration: duration / 1000 } : {})
            return
         }

         if (!duration) {
            window.scrollTo({ top: targetY, behavior: 'smooth' })
            return
         }

         const startY = window.scrollY
         const distance = targetY - startY
         const startTime = performance.now()

         const scroll = (now) => {
            const elapsed = now - startTime
            const progress = Math.min(elapsed / duration, 1)
            const eased = ease(progress)
            window.scrollTo(0, startY + distance * eased)
            if (progress < 1) requestAnimationFrame(scroll)
         }

         requestAnimationFrame(scroll)
      })
   })
}

/* ---------------- SCROLL TO TOP ---------------- */
// The footer's "Başa Dön": straight to the top of the page. Delegated on the document from the
// start, so it works even when a feature set up on DOMContentLoaded fails first; `force` lets
// Lenis scroll while a popup has stopped it.
document.addEventListener('click', (event) => {
   if (!event.target.closest('[data-scroll-top]')) return

   if (window.lenis) {
      window.lenis.scrollTo(0, { force: true })
   } else {
      window.scrollTo({ top: 0, behavior: 'smooth' })
   }
})

/* ---------------- PHONE AUTO FORMAT ---------------- */
function phoneAutoFormat() {
   // React-held inputs format themselves (src/components/forms/ui.tsx formatPhoneInput).
   document.querySelectorAll('[type="tel"]:not([data-react-mask])').forEach((input) => {
      const formatNumber = (value) => {
         value = value.replace(/\D/g, '')
         if (value && value[0] !== '0') value = '0' + value
         if (value === '0') return ''
         const match = value.match(/(\d{0,1})(\d{0,3})(\d{0,3})(\d{0,4})/)
         return match ? (!match[2] ? match[1] : `${match[1]} (${match[2]}) ${match[3]}${match[4] ? '-' + match[4] : ''}`) : ''
      }

      input.addEventListener('input', (e) => (e.target.value = formatNumber(e.target.value)))
      input.addEventListener('keydown', (e) => {
         if (e.key === 'Backspace') {
            e.target.value = e.target.value.replace(/\D/g, '')
         }
      })
   })
}

/* ---------------- SCROLL FOLLOW ---------------- */
function scrollFollow() {
   const elements = document.querySelectorAll('[data-animate]')
   elements.forEach((el) => {
      const raw = el.getAttribute('data-animate')
      const tokens = raw.trim().split(/\s+/)
      const settings = {
         class: tokens[0] || null,
         once: tokens.includes('once'),
         threshold: 0.5,
         margin: '0px',
      }

      tokens.forEach((t) => {
         if (t.startsWith('threshold:')) {
            const val = parseFloat(t.split(':')[1])
            if (!isNaN(val)) settings.threshold = val
         }
         if (t.startsWith('margin:')) settings.margin = t.split(':')[1]
      })

      if (!settings.class) return

      const observer = new IntersectionObserver(
         ([entry], obs) => {
            if (entry.isIntersecting) {
               el.classList.add(settings.class)
               if (settings.once) obs.unobserve(el)
            } else if (!settings.once) {
               el.classList.remove(settings.class)
            }
         },
         {
            threshold: settings.threshold,
            rootMargin: settings.margin,
         },
      )

      observer.observe(el)
   })
}

/* ---------------- CLASS FOLLOW ---------------- */
function classFollow() {
   const watchersMap = new Map()
   document.querySelectorAll('[data-class-watch]').forEach((el) => {
      const key = el.getAttribute('data-class-watch')
      if (key) watchersMap.set(key, el)
   })

   const allFollowers = document.querySelectorAll('[data-class-follow]')
   allFollowers.forEach((follower) => {
      const raw = follower.getAttribute('data-class-follow')
      if (!raw) return

      const tokens = raw.trim().split(/\s+/)
      const [key, className, ...options] = tokens
      if (!key || !className) return

      const isInverse = options.includes('inverse')
      const isOnce = options.includes('once')
      const isAlwaysOpen = options.includes('always-open')
      const watched = watchersMap.get(key)

      if (!watched) return

      const syncClass = () => {
         const hasClass = watched.classList.contains(className)
         const shouldApply = isInverse ? !hasClass : hasClass

         if (isAlwaysOpen && shouldApply) {
            allFollowers.forEach((other) => {
               if (other !== follower) {
                  const otherRaw = other.getAttribute('data-class-follow')
                  if (otherRaw?.includes(className)) {
                     other.classList.remove(className)
                  }
               }
            })
         }

         follower.classList.toggle(className, shouldApply)
      }

      syncClass()

      if (!isOnce) {
         new MutationObserver(syncClass).observe(watched, {
            attributes: true,
            attributeFilter: ['class'],
         })
      }
   })
}

/* ---------------- COPY TO CLIPBOARD ---------------- */
function copyToClipboard() {
   const fallbackCopy = (text) => {
      const textArea = document.createElement('textarea')
      textArea.value = text
      textArea.style.position = 'fixed'
      textArea.style.left = '-999999px'
      textArea.style.top = '-999999px'
      document.body.appendChild(textArea)
      textArea.focus()
      textArea.select()

      return new Promise((resolve, reject) => {
         try {
            const successful = document.execCommand('copy')
            document.body.removeChild(textArea)
            if (successful) {
               resolve()
            } else {
               reject(new Error('Fallback copy failed'))
            }
         } catch (err) {
            document.body.removeChild(textArea)
            reject(err)
         }
      })
   }

   const modernCopy = (text) => {
      if (navigator.clipboard && navigator.clipboard.writeText) {
         return navigator.clipboard.writeText(text)
      } else {
         return fallbackCopy(text)
      }
   }

   document.addEventListener('click', (e) => {
      const button = e.target.closest('[data-copy-button]')
      if (!button || button.disabled) return

      const custom = button.getAttribute('data-copy-content')
      const content = custom || window.location.href

      modernCopy(content)
         .then(() => {
            button.disabled = true
            const [position, rawColor] = (button.getAttribute('data-tooltip-option') || 'top').split(' ')
            const color = rawColor || '#000000'
            const ease = 'cubic-bezier(0.22,0.61,0.36,1)'
            const slide = 8
            const gap = 10

            const transforms = {
               top: {
                  from: `translate(-50%, ${-slide}px) scale(.96)`,
                  to: 'translate(-50%, 0) scale(1)',
               },
               bottom: {
                  from: `translate(-50%, ${slide}px) scale(.96)`,
                  to: 'translate(-50%, 0) scale(1)',
               },
               left: {
                  from: `translate(${-slide}px, -50%) scale(.96)`,
                  to: 'translate(0,-50%) scale(1)',
               },
               right: {
                  from: `translate(${slide}px, -50%) scale(.96)`,
                  to: 'translate(0,-50%) scale(1)',
               },
            }

            const tip = document.createElement('div')
            tip.className = 'copy-tooltip'
            tip.textContent = button.getAttribute('data-tooltip-text') || 'Kopyalandı!'

            tip.style.cssText = `position:absolute; padding:8px 16px; background:${color}e6; color:#fff;font-size:14px; border-radius:6px; white-space:nowrap; pointer-events:none;opacity:0; visibility:hidden; transform:${transforms[position].from};transition:opacity .28s ${ease}, transform .34s ${ease}; z-index:1000;box-shadow:0 4px 12px ${color}33; backdrop-filter:blur(8px); -webkit-backdrop-filter:blur(8px);`

            button.style.position = 'relative'
            button.appendChild(tip)

            switch (position) {
               case 'top':
                  tip.style.bottom = `calc(100% + ${gap}px)`
                  tip.style.left = '50%'
                  break
               case 'bottom':
                  tip.style.top = `calc(100% + ${gap}px)`
                  tip.style.left = '50%'
                  break
               case 'left':
                  tip.style.right = `calc(100% + ${gap}px)`
                  tip.style.top = '50%'
                  break
               case 'right':
                  tip.style.left = `calc(100% + ${gap}px)`
                  tip.style.top = '50%'
                  break
            }

            requestAnimationFrame(() => {
               void tip.offsetWidth
               requestAnimationFrame(() => {
                  tip.style.visibility = 'visible'
                  tip.style.opacity = '1'
                  tip.style.transform = transforms[position].to
               })
            })

            setTimeout(() => {
               tip.style.opacity = '0'
               tip.style.transform = transforms[position].from
               tip.style.transition = `opacity .22s ${ease}, transform .26s ${ease}`
               setTimeout(() => {
                  tip.remove()
                  button.disabled = false
               }, 260)
            }, 1500)
         })
         .catch((err) => {
            console.error('Kopyalama hatası:', err)
            button.disabled = false

            const tip = document.createElement('div')
            tip.className = 'copy-tooltip'
            tip.textContent = 'Kopyalama başarısız!'
            tip.style.cssText = 'position:absolute; padding:8px 16px; background:#ef4444e6; color:#fff;font-size:14px; border-radius:6px; white-space:nowrap; pointer-events:none; z-index:1000; top:calc(100% + 10px); left:50%; transform:translate(-50%, 0);'

            button.style.position = 'relative'
            button.appendChild(tip)

            setTimeout(() => {
               tip.remove()
            }, 2000)
         })
   })
}

/* ---------------- INIT ---------------- */
document.addEventListener('DOMContentLoaded', () => {
   clickTrigger()
   scrollToFeature()
   phoneAutoFormat()
   scrollFollow()
   classFollow()
   copyToClipboard()
})

 

document.querySelector('.custom-select') &&
   document.querySelectorAll('.custom-select').forEach((selectElement) => {
      const currentSelection = selectElement.querySelector('.current')
      const optionElements = selectElement.querySelector('.options .list').querySelectorAll('.option')
      const hiddenInput = selectElement.querySelector('input[type="hidden"]')

      currentSelection.addEventListener('click', () => {
         selectElement.classList.toggle('is-active')
      })

      document.addEventListener('click', (event) => {
         if (!selectElement.contains(event.target)) {
            selectElement.classList.remove('is-active')
         }
      })

      optionElements.forEach((optionElement) => {
         optionElement.addEventListener('click', () => {
            const selectedText = optionElement.querySelector('.text').innerHTML

            currentSelection.querySelector('.text').innerHTML = selectedText
            hiddenInput.value = selectedText

            selectElement.classList.remove('is-active')
            optionElements.forEach((opt) => opt.classList.remove('is-selected'))
            optionElement.classList.add('is-selected')
         })
      })
   })

const logos = document.querySelectorAll('.logo-hover')

if (window.innerWidth >= 1024) {
   logos.forEach((logo) => {
      const intensity = parseFloat(logo.dataset.intensity) || 0.2

      const moveFactor = intensity
      const rotateFactor = intensity * 1.5

      const img = logo.querySelector('img')

      logo.addEventListener('mousemove', (e) => {
         const rect = logo.getBoundingClientRect()
         const x = e.clientX - (rect.left + rect.width / 2)
         const y = e.clientY - (rect.top + rect.height / 2)

         gsap.to(logo, {
            x: x * moveFactor,
            y: y * moveFactor,
            duration: 0.3,
            ease: 'power3.out',
         })

         if (img) {
            gsap.to(img, {
               rotateX: -y * rotateFactor,
               rotateY: x * rotateFactor,
               transformPerspective: 1000,
               duration: 0.3,
               ease: 'power3.out',
            })
         }
      })

      logo.addEventListener('mouseleave', () => {
         gsap.to(logo, {
            x: 0,
            y: 0,
            duration: 0.5,
            ease: 'power3.out',
         })

         if (img) {
            gsap.to(img, {
               rotateX: 0,
               rotateY: 0,
               duration: 0.5,
               ease: 'power3.out',
            })
         }
      })
   })
}

document.fonts.ready.then(() => {
   // Same breakpoint as the `md:opacity-0` that hides these until they are split: skipping up to
   // 1024px (as the prototype did) left them invisible between 768px and 1024px.
   if (!window.matchMedia('(min-width: 48rem)').matches) return

   const elements = document.querySelectorAll('.split')
   if (!elements.length) return

   // Splitting forces a layout of the whole page (~100-200ms here). Done while the browser is
   // idle, one element at a time, it no longer lands in the middle of a scroll; the lines stay
   // hidden (md:opacity-0) until the element comes into view and animates as before.
   const splitLines = (el) => (el.__split ??= SplitText.create(el, { type: 'lines', linesClass: 'line', mask: 'lines' }))
   const queue = [...elements]
   const idle = window.requestIdleCallback ?? ((cb) => setTimeout(() => cb({ timeRemaining: () => 0 }), 200))
   const presplit = () => {
      const el = queue.shift()
      if (!el) return
      if (!el.dataset.splitDone) splitLines(el)
      idle(presplit)
   }
   idle(presplit)

   const observer = new IntersectionObserver(
      (entries) => {
         entries.forEach((entry) => {
            if (!entry.isIntersecting) return

            const el = entry.target

            if (el.dataset.splitDone) return
            el.dataset.splitDone = 'true'

            const split = el.__split ?? splitLines(el)

            gsap.set(el, { opacity: 1 })

            gsap.from(split.lines, {
               duration: 0.8,
               yPercent: 100,
               opacity: 0,
               stagger: 0.06,
               ease: 'power3.out',
               clearProps: 'all',
            })

            observer.unobserve(el)
         })
      },
      {
         threshold: 0.3,
         rootMargin: '0px 0px -10% 0px',
      },
   )

   elements.forEach((el) => observer.observe(el))
})
 
if (window.innerWidth > 1024) {
   gsap.utils.toArray('.parallax-wrap').forEach((wrapper) => {
      const img = wrapper.querySelector('.parallax-img')
      if (!img) return

      gsap.fromTo(
         img,
         { y: '-40%' },
         {
            y: '40%',
            ease: 'none',
            scrollTrigger: {
               trigger: wrapper,
               start: 'top bottom',
               end: 'bottom top',
               scrub: true,
            },
         },
      )
   })
  
}

document.addEventListener('DOMContentLoaded', () => {
   const flag = document.querySelector('.flag')

   if (flag && window.innerWidth < 1280) {
      flag.addEventListener('click', (e) => {
         e.stopPropagation()
         flag.classList.toggle('active')
      })

      document.addEventListener('click', (e) => {
         if (!flag.contains(e.target)) {
            flag.classList.remove('active')
         }
      })
   }
})

if (window.innerWidth > 1024) {
   const stickyItems = document.querySelectorAll('.sticky-item')
   const header = document.querySelector('.field-header')
   stickyItems.forEach((item) => {
      window.addEventListener('scroll', () => {
         if (!header.classList.contains('scroll-up') && header.classList.contains('scroll-down')) {
            item.style.top = '160px'
         } else if (header.classList.contains('scroll-up')) {
            item.removeAttribute('style')
         }
      })
   })
}
 
 

const articles = document.querySelectorAll('.prose')
if (articles.length > 0) {
   articles.forEach((article) => {
      const tables = article.querySelectorAll('table')
      if (tables.length > 0) {
         tables.forEach((table) => {
            const wrapper = document.createElement('div')
            wrapper.className = 'table-wrapper'
            table.insertAdjacentElement('afterend', wrapper)
            wrapper.appendChild(table)
         })
      }
   })
}



const countdownContainers = document.querySelectorAll("[data-countdown]");

if (countdownContainers.length > 0) {
   countdownContainers.forEach(container => {
      const targetDateStr = container.getAttribute("data-countdown");
      if (!targetDateStr) return;
      
      const targetDate = new Date(targetDateStr).getTime();
      const endText = container.getAttribute("data-countdown-end-text") || "Campaign ended";
      const textEl = container.querySelector("[data-countdown-text]");
      const timerEl = container.querySelector("[data-countdown-timer]");
      
      const updateTimer = () => {
         const now = new Date().getTime();
         const distance = targetDate - now;

         if (distance <= 0) {
            clearInterval(interval);
            if (textEl) textEl.innerHTML = endText;
            if (timerEl) timerEl.style.display = "none";
            return;
         }

         const days = Math.floor(distance / (1000 * 60 * 60 * 24));
         const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
         const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
         const seconds = Math.floor((distance % (1000 * 60)) / 1000);

         const pad = (num) => num.toString().padStart(2, '0');
         
         if (timerEl) {
             timerEl.innerHTML = `${pad(days)}:${pad(hours)}:${pad(minutes)}:${pad(seconds)}`;
         }
      };

      const interval = setInterval(updateTimer, 1000);
      updateTimer();
   });
}

// if (document.querySelector('.following-cursor') && window.innerWidth > 1024) {
//    let cursors = document.querySelectorAll('.following-cursor')

//    cursors.forEach((cursor) => {
//       let wrapper = cursor.closest('.following-cursor-wrapper')
//       let textField = cursor.querySelector('.text-field')

//       gsap.set(textField, { scale: 0 })

//       wrapper.addEventListener(
//          'pointermove',
//          (event) => {
//             let wrapperRect = wrapper.getBoundingClientRect()
//             let cursorWidth = cursor.offsetWidth
//             let cursorHeight = cursor.offsetHeight

//             let offsetX = event.clientX - wrapperRect.left
//             let offsetY = event.clientY - wrapperRect.top

//             cursor.style.left = offsetX - cursorWidth / 2 + 'px'
//             cursor.style.top = offsetY - cursorHeight / 2 + 'px'

//             const isCursorClick = event.target.closest('.cursor-click')

//             gsap.to(textField, {
//                scale: isCursorClick ? 0 : 1,
//                duration: 0.25,
//             })
//          },
//          true
//       )

//       wrapper.addEventListener('mouseleave', () => {
//          gsap.to(textField, {
//             scale: 0,
//             duration: 0.3,
//          })
//       })
//    })
// }