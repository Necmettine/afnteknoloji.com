/* Detect mobile breakpoint change - - - - - - - - - - - - - - */

// const mediaQuery = window.matchMedia(`(max-width: ${mobileBreakpoint - 1}px)`)
// mediaQuery.addEventListener('change', () => {
//    location.reload()
// })

/* Trigger fancybox - - - - - - - - - - - - - - - - - - - - - - */

import { Fancybox } from '@fancyapps/ui'

Fancybox.bind('[data-fancybox]', {
   placeFocusBack: false,
   autoFocus: false,
   trapFocus: false,
   dragToClose: false,
   Thumbs: false,
   Toolbar: {
      display: ['zoom'],
   },
})

if (document.querySelector('.projectCarousel')) {
   const projectCarousel = new Swiper('.projectCarousel', {
      modules: [A, P, N],
      slidesPerView: 1.5,
      speed: 2500,
      spaceBetween: 20,
      resistance: true,
      resistanceRatio: 0,
      centeredSlides: true,
      loop: true,
      autoplay: {
         delay: 0,
         disableOnInteraction: false,
         pauseOnMouseEnter: true,
      },
      breakpoints: {
         768: { slidesPerView: 1.5, spaceBetween: 25 },
         991: { slidesPerView: 1.5, spaceBetween: 25 },
         1025: { slidesPerView: 4, spaceBetween: 30 },
         1281: { slidesPerView: 5, spaceBetween: 30 },
         1560: { slidesPerView: 5, spaceBetween: 16 },
      },
   })
}

if (document.querySelector('.swiperAboutMini')) {
   const swiperAboutMini = new Swiper('.swiperAboutMini', {
      modules: [A, P, N, EC],
      slidesPerView: 1,
      speed: 1000,
      spaceBetween: 20,
      resistance: true,
      resistanceRatio: 0,
      loop: false,
      effect: 'creative',
      creativeEffect: {
         prev: { opacity: 0 },
         next: { opacity: 0 },
      },
      autoplay: {
         delay: 5000,
         disableOnInteraction: false,
         pauseOnMouseEnter: true,
      },
      pagination: {
         el: '.swiperAboutMini-pagination',
         clickable: true,
         renderBullet: function (index, className) {
            return `<span class="${className}"></span>`
         },
      },
   })
}

const options = {
   modules: [A],
   slidesPerView: 1.2,
   speed: 5000,
   spaceBetween: 10,
   resistance: true,
   resistanceRatio: 0,
   watchSlidesProgress: true,
   slideToClickedSlide: true,
   allowTouchMause: false,
   loop: true,
   direction: 'horizontal',
   autoplay: {
      delay: 0,
      disableOnInteraction: false,
      pauseOnMouseEnter: true,
   },
   breakpoints: {
      748: {
         slidesPerView: 3,
         direction: 'horizontal',
      },
      991: {
         slidesPerView: 3,
         direction: 'horizontal',
      },
      1025: {
         slidesPerView: 3,
         direction: 'vertical',
      },
      1281: {
         slidesPerView: 4,
         direction: 'vertical',
      },
   },
}

if (document.querySelector('.swiperBreakOne')) {
   const swiperBreakOne = new Swiper('.swiperBreakOne', options)
   const swiperBreakTwo = new Swiper('.swiperBreakTwo', options)
}

if (document.querySelector('.swiperBreakInsta')) {
   const swiperBreakInsta = new Swiper('.swiperBreakInsta', {
      modules: [A, P, N, Px],
      slidesPerView: 1,
      speed: 1000,
      resistance: true,
      resistanceRatio: 0,
      parallax: true,
      loop: false,
      autoplay: {
         delay: 4000,
         disableOnInteraction: false,
         pauseOnMouseEnter: true,
      },
      navigation: {
         nextEl: '.swiperBreakInsta-next',
         prevEl: '.swiperBreakInsta-prev',
         disabledClass: 'disabled',
      },
      pagination: {
         el: '.swiperBreakInsta-pagination',
         clickable: true,
         renderBullet: function (index, className) {
            return `<span class="${className}"></span>`
         },
      },
   })
}

if (document.querySelector('.swiperFactoryImages') && document.querySelector('.swiperFactoryText') && document.querySelector('.swiperFactory')) {
   const tabItems = document.querySelectorAll('.tab-item')
   const factorySlides = document.querySelectorAll('.swiperFactory .swiper-slide')

   const swiperImages = new Swiper('.swiperFactoryImages', {
      modules: [A, N, EC],
      slidesPerView: 1,
      speed: 1000,
      resistance: true,
      resistanceRatio: 0,
      watchSlidesProgress: true,
      parallax: true,
      loop: false,
      allowTouchMove: false,
      effect: 'creative',
      creativeEffect: {
         prev: { opacity: 0, scale: 1.1 },
         next: { opacity: 0, scale: 1.1 },
      },
   })

   const swiperText = new Swiper('.swiperFactoryText', {
      modules: [A, N, EC],
      slidesPerView: 1,
      speed: 1000,
      resistance: true,
      resistanceRatio: 0,
      watchSlidesProgress: true,
      allowTouchMove: false,
      parallax: true,
      loop: false,
      effect: 'creative',
      creativeEffect: {
         prev: { opacity: 0 },
         next: { opacity: 0 },
      },
   })

   function updateActiveSlide(index) {
      factorySlides.forEach((slide, i) => {
         slide.classList.toggle('swiper-slide-active', i === index)
      })
   }

   function updateTabs(index) {
      tabItems.forEach((item, i) => {
         const isActive = i === index

         item.classList.toggle('active', isActive)

         const textSoon = item.querySelector('.text-soon')

         if (textSoon) {
            textSoon.classList.toggle('active', isActive)
         }
      })
   }

   function syncSwipers(index) {
      swiperImages.slideTo(index)
      swiperText.slideTo(index)

      updateActiveSlide(index)
      updateTabs(index)
   }

   const swiperMain = new Swiper('.swiperFactory', {
      modules: [A, N],
      slidesPerView: 1.2,
      spaceBetween: 30,
      speed: 1000,
      resistance: true,
      resistanceRatio: 0,
      watchSlidesProgress: true,
      parallax: true,
      loop: false,
      allowTouchMove: true,

      navigation: {
         nextEl: '.swiperFactoryImages-next',
         prevEl: '.swiperFactoryImages-prev',
         disabledClass: 'disabled',
      },

      breakpoints: {
         481: {
            slidesPerView: 1.5,
            centeredSlides: false,
         },
         991: {
            slidesPerView: 2,
            centeredSlides: false,
         },
         1025: {
            slidesPerView: 2,
            centeredSlides: true,
         },
         1440: {
            slidesPerView: 2.5,
            centeredSlides: true,
         },
      },

      on: {
         slideChange: function () {
            syncSwipers(this.realIndex)
         },
      },
   })

   tabItems.forEach((tabItem, index) => {
      tabItem.addEventListener('click', () => {
         syncSwipers(index)
         swiperMain.slideTo(index)
      })
   })

   factorySlides.forEach((slide, index) => {
      slide.addEventListener('click', () => {
         syncSwipers(index)
         swiperMain.slideTo(index)
      })
   })

   syncSwipers(0)
}

if (document.querySelector('.swiperOriginImage') && document.querySelector('.swiperOriginThumb') && document.querySelector('.swiperOriginText')) {
   let isSyncing = false

   const swiperOriginThumb = new Swiper('.swiperOriginThumb', {
      modules: [A, C, EC, N, T],

      slidesPerView: 3,
      spaceBetween: 7,
      speed: 1000,

      watchSlidesProgress: true,
      slideToClickedSlide: true,

      freeMode: true,
      watchOverflow: true,
      centerInsufficientSlides: true,

      loop: false,

      breakpoints: {
         640: { slidesPerView: 3 },
         768: { slidesPerView: 3 },
         1024: { slidesPerView: 4 },
         1280: { slidesPerView: 4 },
         1560: { slidesPerView: 5 },
      },
   })

   const swiperOriginImage = new Swiper('.swiperOriginImage', {
      modules: [A, N, C, EC, T],

      slidesPerView: 1,
      speed: 1000,
      parallax: true,
      loop: false,

      effect: 'creative',
      creativeEffect: {
         prev: { opacity: 0 },
         next: { opacity: 0 },
      },

      navigation: {
         nextEl: '.swiperOriginImage-next',
         prevEl: '.swiperOriginImage-prev',
         disabledClass: 'disabled',
      },

      thumbs: {
         swiper: swiperOriginThumb,
      },
   })

   const swiperOriginText = new Swiper('.swiperOriginText', {
      modules: [A, P, N, EC],

      slidesPerView: 1,
      speed: 1000,
      spaceBetween: 20,
      loop: false,

      effect: 'creative',
      creativeEffect: {
         prev: { opacity: 0 },
         next: { opacity: 0 },
      },
   })

   swiperOriginImage.on('slideChange', () => {
      if (isSyncing) return
      isSyncing = true

      const index = swiperOriginImage.activeIndex

      swiperOriginText.slideTo(index)
      swiperOriginThumb.slideTo(index, 1000, true)

      setTimeout(() => {
         isSyncing = false
      }, 50)
   })
   swiperOriginThumb.on('click', (swiper) => {
      const index = swiper.clickedIndex
      if (typeof index === 'undefined') return

      if (isSyncing) return
      isSyncing = true

      swiperOriginImage.slideTo(index)
      swiperOriginText.slideTo(index)

      setTimeout(() => {
         isSyncing = false
      }, 50)
   })

   swiperOriginText.on('slideChange', () => {
      if (isSyncing) return
      isSyncing = true

      const index = swiperOriginText.activeIndex

      swiperOriginImage.slideTo(index)
      swiperOriginThumb.slideTo(index, 1000, true)

      setTimeout(() => {
         isSyncing = false
      }, 50)
   })
}

if (document.querySelector('.historySwiperText') && document.querySelector('.historySwiperThumb')) {
   const customerEl = document.querySelector('.historySwiperText')
   const customerThumb = document.querySelector('.historySwiperThumb')

   const historySwiperThumb = new Swiper(customerThumb, {
      modules: [A, EC, N, T],
      slidesPerView: 3,
      speed: 1000,
      resistance: true,
      resistanceRatio: 0,
      watchSlidesProgress: true,
      slideToClickedSlide: true,
      loop: false,
      breakpoints: {
         991: {
            slidesPerView: 3,
            centeredSlides: false,
         },
         1025: {
            slidesPerView: 4,
            centeredSlides: false,
         },
         1281: {
            slidesPerView: 4,
            centeredSlides: false,
         },
      },
   })

   const historySwiperText = new Swiper(customerEl, {
      modules: [A, N, Px, EC, T],
      slidesPerView: 1,
      speed: 1000,
      resistance: true,
      resistanceRatio: 0,
      parallax: true,
      watchSlidesProgress: true,
      loop: false,
      effect: 'creative',
      creativeEffect: {
         prev: {
            opacity: 0,
         },
         next: {
            opacity: 0,
         },
      },
      navigation: {
         nextEl: '.history-next',
         prevEl: '.history-prev',
         disabledClass: 'disabled',
      },
      thumbs: {
         swiper: historySwiperThumb,
      },
   })

   historySwiperThumb.on('click', (swiper, event) => {
      const clickedIndex = swiper.clickedIndex
      if (typeof clickedIndex !== 'undefined') {
         historySwiperText.slideToLoop(clickedIndex)
         historySwiperThumb.slideToLoop(clickedIndex)
      }
   })
}

if (document.querySelector('.swiperPastryHome')) {
   const swiperPastryHome = new Swiper('.swiperPastryHome', {
      modules: [A, P, N],
      slidesPerView: 1.1,
      speed: 1000,
      spaceBetween: 20,
      resistance: true,
      resistanceRatio: 0,
      centeredSlides: true,
      loop: true,
      navigation: {
         nextEl: '.swiperPastryHome-next',
         prevEl: '.swiperPastryHome-prev',
         disabledClass: 'disabled',
      },
      autoplay: {
         delay: 4000,
         disableOnInteraction: false,
         pauseOnMouseEnter: true,
      },
      breakpoints: {
         768: { slidesPerView: 2, spaceBetween: 25 },
         991: { slidesPerView: 3, spaceBetween: 25 },
         1025: { slidesPerView: 3, spaceBetween: 30 },
         1281: { slidesPerView: 3.2, spaceBetween: 30 },
         1560: { slidesPerView: 3.2, spaceBetween: 16 },
      },
   })
}

if (document.querySelector('.swiperHomeOne')) {
   const swiperHomeOne = new Swiper('.swiperHomeOne', {
      modules: [A],
      slidesPerView: 1.5,
      speed: 5000,
      spaceBetween: 10,
      resistance: true,
      resistanceRatio: 0,
      watchSlidesProgress: true,
      slideToClickedSlide: true,
      loop: true,
      direction: 'horizontal',
      autoplay: {
         delay: 0,
         disableOnInteraction: false,
         pauseOnMouseEnter: false,
      },
      breakpoints: {
         748: {
            slidesPerView: 3,
            direction: 'horizontal',
         },
         991: {
            slidesPerView: 3,
            direction: 'horizontal',
         },
         1025: {
            slidesPerView: 3,
            direction: 'vertical',
         },
         1281: {
            slidesPerView: 2.5,
            direction: 'vertical',
         },
      },
   })
}

if (document.querySelector('.swiperStoryTitle') && document.querySelector('.swiperStoryDesc')) {
   const swiperStoryDesc = new Swiper('.swiperStoryDesc', {
      modules: [A, N, P, EC, C],
      slidesPerView: 1,
      speed: 1000,
      resistance: true,
      loop: false,
      resistanceRatio: 0,
      effect: 'creative',
      creativeEffect: {
         prev: { opacity: 0 },
         next: { opacity: 0 },
      },
      navigation: {
         nextEl: '.swiperStoryDesc-next',
         prevEl: '.swiperStoryDesc-prev',
         disabledClass: 'disabled',
      },
   })

   const swiperStoryTitle = new Swiper('.swiperStoryTitle', {
      modules: [A, N, C, P, EC],
      slidesPerView: 1,
      speed: 1000,
      resistance: true,
      resistanceRatio: 0,
      loop: false,
      effect: 'creative',
      creativeEffect: {
         prev: { opacity: 0 },
         next: { opacity: 0 },
      },
      autoplay: {
         delay: 4500,
         disableOnInteraction: false,
         pauseOnMouseEnter: true,
      },
      pagination: {
         el: '.swiperStory-pagination',
         clickable: true,
         bulletClass: 'story-bullet',
         bulletActiveClass: 'story-bullet-active',
         renderBullet: function (index, className) {
            // Burada Tailwind sınıflarını ekliyoruz
            return `<span class="${className} block w-10 h-0.5 bg-gray-400 rounded-sm cursor-pointer transition-all duration-500 hover:bg-gray-500"></span>`
         },
      },
   })

   swiperStoryTitle.controller.control = swiperStoryDesc
   swiperStoryDesc.controller.control = swiperStoryTitle
}

if (document.querySelector('.historyText') && document.querySelector('.historySwiperImage')) {
   const customerEl = document.querySelector('.historyText')
   const customerThumb = document.querySelector('.historySwiperImage')

   const historySwiperImage = new Swiper(customerThumb, {
      modules: [A, EC, N, T],
      slidesPerView: 3,
      speed: 1000,
      spaceBetween: 5,
      resistance: true,
      resistanceRatio: 0,
      watchSlidesProgress: true,
      slideToClickedSlide: true,
      loop: false,
      breakpoints: {
         991: {
            slidesPerView: 3,
            centeredSlides: false,
         },
         1025: {
            slidesPerView: 4,
            centeredSlides: false,
         },
         1281: {
            slidesPerView: 4,
            centeredSlides: false,
         },
      },
   })

   const historyText = new Swiper(customerEl, {
      modules: [A, N, Px, EC, T],
      slidesPerView: 1,
      speed: 1000,
      resistance: true,
      resistanceRatio: 0,
      parallax: true,
      watchSlidesProgress: true,
      loop: false,
      effect: 'creative',
      creativeEffect: {
         prev: {
            opacity: 0,
         },
         next: {
            opacity: 0,
         },
      },
      navigation: {
         nextEl: '.historyImage-next',
         prevEl: '.historyImage-prev',
         disabledClass: 'disabled',
      },
      thumbs: {
         swiper: historySwiperImage,
      },
   })

   historySwiperImage.on('click', (swiper, event) => {
      const clickedIndex = swiper.clickedIndex
      if (typeof clickedIndex !== 'undefined') {
         historyText.slideToLoop(clickedIndex)
         historySwiperImage.slideToLoop(clickedIndex)
      }
   })
}

if (document.querySelector('.swiperHeroImage') && document.querySelector('.swiperHeroText')) {
   const AUTOPLAY_DELAY = 4500
   const SPEED = 1000

   function getSlideDelay(swiper) {
      const activeSlide = swiper.slides[swiper.activeIndex]
      const customDelay = activeSlide?.dataset?.swiperAutoplay
      return customDelay ? parseInt(customDelay) : AUTOPLAY_DELAY
   }

   function startCircleProgress(duration) {
      const circles = document.querySelectorAll('.swiperHeroText-next .outer')

      circles.forEach((circle) => {
         circle.style.transition = 'none'
         circle.style.strokeDashoffset = '251.3'
      })

      requestAnimationFrame(() => {
         requestAnimationFrame(() => {
            circles.forEach((circle) => {
               circle.style.transition = `stroke-dashoffset ${duration}ms linear`
               circle.style.strokeDashoffset = '0'
            })
         })
      })
   }

   function resetCircleProgress() {
      const circles = document.querySelectorAll('.swiperHeroText-next .outer')
      circles.forEach((circle) => {
         circle.style.transition = 'none'
         circle.style.strokeDashoffset = '251.3'
      })
   }

   const swiperHeroText = new Swiper('.swiperHeroText', {
      modules: [A, N, P, EC, C],
      slidesPerView: 1,
      speed: SPEED,
      resistance: true,
      resistanceRatio: 0,
      loop: false,
      effect: 'creative',
      creativeEffect: {
         prev: { opacity: 0 },
         next: { opacity: 0 },
      },
   })

   const swiperHeroImage = new Swiper('.swiperHeroImage', {
      modules: [A, N, C, P, Px],
      slidesPerView: 1,
      speed: SPEED,
      resistance: true,
      resistanceRatio: 0,
      loop: false,
      parallax: true,

      autoplay: {
         delay: AUTOPLAY_DELAY,
         disableOnInteraction: false,
         pauseOnMouseEnter: false,
      },

      navigation: {
         nextEl: '.swiperHeroText-next',
         prevEl: '.swiperHeroText-prev',
         disabledClass: 'disabled',
      },

      on: {
         afterInit(swiper) {
            const delay = getSlideDelay(swiper)
            startCircleProgress(delay)
         },

         slideChangeTransitionStart(swiper) {
            resetCircleProgress()
         },

         slideChangeTransitionEnd(swiper) {
            const isLastSlide = swiper.isEnd && !swiper.params.loop
            if (!isLastSlide) {
               const delay = getSlideDelay(swiper)
               startCircleProgress(delay)
            }
         },

         autoplayPause() {
            const circles = document.querySelectorAll('.swiperHeroText-next .outer')
            circles.forEach((circle) => {
               const current = getComputedStyle(circle).strokeDashoffset
               circle.style.transition = 'none'
               circle.style.strokeDashoffset = current
            })
         },

         autoplayResume(swiper) {
            const progress = swiper.autoplay.timeLeft
            startCircleProgress(progress)
         },
      },
   })

   swiperHeroImage.controller.control = swiperHeroText
   swiperHeroText.controller.control = swiperHeroImage
}

if (document.querySelector('.swiperPastryDetail')) {
   const swiperPastryDetail = new Swiper('.swiperPastryDetail', {
      modules: [A, P, N],
      slidesPerView: 1,
      speed: 1000,
      spaceBetween: 20,
      resistance: true,
      resistanceRatio: 0,
      // Centred and looping, the suggestions opened two to a view and shuffled as they wrapped.
      loop: false,
      autoplay: {
         delay: 4500,
         disableOnInteraction: false,
         pauseOnMouseEnter: true,
      },
      navigation: {
         nextEl: '.swiperPastryDetail-next',
         prevEl: '.swiperPastryDetail-prev',
         disabledClass: 'disabled',
      },
      breakpoints: {
         768: { slidesPerView: 2, spaceBetween: 25 },
         991: { slidesPerView: 2, spaceBetween: 25 },
         1025: { slidesPerView: 3, spaceBetween: 30 },
         1281: { slidesPerView: 3, spaceBetween: 30 },
         1560: { slidesPerView: 3, spaceBetween: 16 },
      },
   })
}
