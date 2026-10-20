/* Global Variables - - - - - - - - - - - - - - - - - - - - - - - - - - - - - */
window.mobileBreakpoint = 1024
window.isSafari = /^((?!chrome|android).)*safari/i.test(navigator.userAgent)
window.isFirefox = navigator.userAgent.toLowerCase().includes('firefox')

/* Swiper - - - - - - - - - - - - - - - - - - - - - - - - - - - - - */
import Swiper from 'swiper'
import { Navigation, Pagination, Autoplay, Grid, EffectCreative, EffectFade, Parallax, Thumbs, Controller, Scrollbar } from 'swiper/modules'

window.Swiper = Swiper
window.N = Navigation
window.P = Pagination
window.A = Autoplay
window.EC = EffectCreative
window.EF = EffectFade
window.Px = Parallax
window.T = Thumbs
window.C = Controller
window.S = Scrollbar
window.G = Grid

/* GSAP - - - - - - - - - - - - - - - - - - - - - - - - - - - - - */
import gsap from 'gsap'
import ScrollTrigger from 'gsap/ScrollTrigger'
import SplitText from 'gsap/src/SplitText'
import CustomEase from 'gsap/CustomEase'
import { ScrollToPlugin } from 'gsap/ScrollToPlugin'

gsap.registerPlugin(ScrollTrigger, SplitText, CustomEase, ScrollToPlugin)
window.gsap = gsap
window.ScrollTrigger = ScrollTrigger
window.SplitText = SplitText
window.CustomEase = CustomEase
window.ScrollToPlugin = ScrollToPlugin

/* Lenis - - - - - - - - - - - - - - - - - - - - - - - - - - - - - */
/* import Lenis from 'lenis'
if (window.innerWidth >= mobileBreakpoint) {
   window.lenis = new Lenis({
      autoRaf: true,
   })
} 

/* Fancybox - - - - - - - - - - - - - - - - - - - - - - - - - - - - - */
import { Fancybox } from '@fancyapps/ui'
window.Fancybox = Fancybox

/* JS Cookie - - - - - - - - - - - - - - - - - - - - - - - - - - - - - */
import Cookies from 'js-cookie'
window.Cookies = Cookies

/* Leaflet - - - - - - - - - - - - - - - - - - - - - - - - - - - - - */
// The prototype loads Leaflet from unpkg; bundled here instead of a runtime CDN.
import L from 'leaflet'
window.L = L

// STİCKY HEADER
// Guarded: a page without the header (panel previews, starter views) must not stop the scripts below.
let smartMenuHeaderField = document.querySelector('.field-header')
if (smartMenuHeaderField) {
let smartMenuHeaderHeight = smartMenuHeaderField.offsetHeight
let smartMenuCurrentScrollTop = window.pageYOffset || document.documentElement.scrollTop
if (smartMenuCurrentScrollTop >= smartMenuHeaderHeight / 5) {
   smartMenuHeaderField.classList.add('scroll-up')
   smartMenuHeaderField.classList.add('scroll-down')
} else {
   smartMenuHeaderField.classList.remove('scroll-up')
   smartMenuHeaderField.classList.remove('scroll-down')
}

let smartMenuLastScrollTop = 0
let smartMenuStickyObjects = document.querySelectorAll('.sticky-el')
window.addEventListener(
   'scroll',
   function () {
      let smartMenuScrollTop = window.pageYOffset || document.documentElement.scrollTop
      if (smartMenuScrollTop > smartMenuLastScrollTop && smartMenuScrollTop > smartMenuHeaderHeight / 5) {
         smartMenuStickyObjects.forEach((el) => {
            el.style.top = `30px`
         })
         smartMenuHeaderField.classList.add('scroll-up')
         smartMenuHeaderField.classList.add('scroll-down')
      } else {
         smartMenuStickyObjects.forEach((el) => {
            el.style.top = `${smartMenuHeaderHeight + 30}px`
         })
         if (smartMenuScrollTop > smartMenuHeaderHeight / 5) {
            smartMenuHeaderField.classList.remove('scroll-up')
            smartMenuHeaderField.classList.add('scroll-down')
         } else {
            smartMenuHeaderField.classList.remove('scroll-up')
            smartMenuHeaderField.classList.remove('scroll-down')
         }
      }
      smartMenuLastScrollTop = smartMenuScrollTop
   },
   false,
)
}

import Lenis from 'lenis'

let lenis = null
let rafId = null

function startRaf() {
   function raf(time) {
      if (!lenis) return
      lenis.raf(time)
      rafId = requestAnimationFrame(raf)
   }
   rafId = requestAnimationFrame(raf)
}

function stopRaf() {
   if (rafId) {
      cancelAnimationFrame(rafId)
      rafId = null
   }
}

function initLenis() {
   if (window.innerWidth <= 1024 || lenis) return

   lenis = new Lenis({
      duration: 1.8,
   })

   window.lenis = lenis

   // The home intro locks the document until it finishes; Lenis must not scroll it meanwhile.
   if (document.documentElement.classList.contains('home-intro-locked')) {
      lenis.stop()
   }

   lenis.on('scroll', ScrollTrigger.update)

   startRaf()
}

function destroyLenis() {
   if (!lenis) return

   stopRaf()
   lenis.destroy()
   lenis = null
   window.lenis = null
}

initLenis()

window.addEventListener('resize', () => {
   if (window.innerWidth > 1024) {
      initLenis()
   } else {
      destroyLenis()
   }
})

const scrollToElements = document.querySelectorAll('[data-scroll-to]')

const scrollToFunc = (target, duration = 1.8, offset = 0) => {
   if (window.lenis) {
      window.lenis.scrollTo(target, {
         offset,
         duration,
         easing: (t) => t,
      })
   } else {
      const targetEl = typeof target === 'string' ? document.querySelector(target) : target
      if (targetEl) {
         window.scrollTo({
            top: targetEl.offsetTop + offset,
            behavior: 'smooth',
         })
      }
   }
}

if (scrollToElements.length > 0) {
   scrollToElements.forEach((el) => {
      const options = el.getAttribute('data-scroll-to').split('|')

      const target = options[0]
      const duration = parseFloat(options[1]) || 0.5
      const offset = parseInt(options[2]) || 0

      el.addEventListener('click', (e) => {
         e.preventDefault()
         e.stopPropagation()
         scrollToFunc(target, duration, offset)
      })
   })
}
