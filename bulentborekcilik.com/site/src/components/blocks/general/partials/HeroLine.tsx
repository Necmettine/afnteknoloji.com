/** Port of components/page-blocks/general/partials/hero-line.blade.php: the About Us hero line, drawn by HERO_LINE_SCRIPT. */
const D =
  'M164.857 567.395C312.215 518.188 420.135 555.851 489.104 575.025V578.253C312.215 538.145 124.632 631.276 124.632 631.276L164.857 420.85C181.928 355.99 123.946 312.164 123.946 312.164L56.1533 282.327C-35.5779 209.642 12.6915 115.043 12.6915 115.043C55.6629 43.2381 196.644 61.4339 196.644 61.4339L223.428 57.9121C280.821 0.292082 380.793 4.00949 380.793 4.00949C544.731 8.60736 616.057 111.326 616.057 111.326L649.217 121.304C829.933 168.359 756.254 292.696 756.254 292.696C698.467 375.067 519.027 358.045 519.027 358.045V354.23C685.321 342.295 707.689 262.077 707.689 262.077C728.292 167.478 616.154 151.141 616.154 151.141C616.154 229.794 544.438 238.109 544.438 238.109C597.711 171.098 534.627 107.413 534.627 107.413C451.431 23.2814 320.064 50.5751 320.064 50.5751C204.493 86.7711 229.511 170.902 229.511 170.902C180.947 154.076 189.384 109.956 189.384 109.956C123.455 76.0101 74.9903 127.075 74.9903 127.075C-7.81308 225.196 145.432 284.87 145.432 284.87C133.855 246.033 161.423 213.359 161.423 213.359C145.53 270.099 194.584 283.99 194.584 283.99C159.854 231.457 207.436 194.576 207.436 194.576C189.188 267.555 240.008 272.055 240.008 272.055C288.473 284.773 308.979 244.957 308.979 244.957C301.817 194.674 330.562 174.032 330.562 174.032C305.839 264.718 419.84 312.653 419.84 312.653C414.641 318.425 384.619 314.414 384.619 314.414C282.587 289.859 228.725 332.414 228.725 332.414C193.21 349.534 196.644 453.426 196.644 453.426C303.19 430.437 379.911 466.828 379.911 466.828C233.631 447.361 164.76 567.297 164.76 567.297'

export function HeroLine() {
  return (
    <svg id="animated-svg" width="781" height="646" viewBox="0 0 781 646" fill="none" xmlns="http://www.w3.org/2000/svg">
      <g clipPath="url(#clip0_34256_2668)">
        <path d={D} fill="transparent" fillOpacity="0.05" />
        <path id="main-path" d={D} stroke="white" strokeOpacity="0.6" strokeWidth="1.48158" />
      </g>
      <defs>
        <clipPath id="clip0_34256_2668">
          <rect width="781" height="645.11" fill="white" />
        </clipPath>
      </defs>
    </svg>
  )
}

/** Port of partials/hero-line-script.blade.php (pushed to the page's scripts in the old view). */
export const HERO_LINE_SCRIPT = `
const path = document.getElementById('main-path')
const svg = document.getElementById('animated-svg')
if (path && svg) {
  const len = path.getTotalLength()
  path.style.strokeDasharray = len
  path.style.strokeDashoffset = len
  path.style.transition = 'none'

  function animate() {
    path.style.strokeDashoffset = len
    path.getBoundingClientRect()
    path.style.transition = 'stroke-dashoffset 3s ease-in-out'
    path.style.strokeDashoffset = '0'
  }

  animate()

  svg.addEventListener('click', function () {
    path.style.transition = 'none'
    path.style.strokeDashoffset = len
    path.getBoundingClientRect()
    path.style.transition = 'stroke-dashoffset 3s ease-in-out'
    path.style.strokeDashoffset = '0'
  })
}
`
