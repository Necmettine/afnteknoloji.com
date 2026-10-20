/** Port of components/ui/penta-logo.blade.php: the agency signature from the prototype's penta-logo partial. */
export function PentaLogo() {
  return (
    <a href="https://www.pentayazilim.com" title="Profesyonel Web Tasarım Ajansı - Penta Yazılım" rel="dofollow" target="_blank" data-text="Penta Yazılım" className="penta-logo white opacity-100">
      <span className="penta-text penta-design-text">Web Tasarım</span>
      <span style={{ position: 'absolute', left: '-9999px', width: '1px', height: '1px', overflow: 'hidden' }}>İstanbul Web Tasarım Ajansı - Penta Yazılım</span>
      <img className="penta-logo-p invert" src="https://www.pentayazilim.com/penta-logo/penta-yazilim-p-s-b.png" alt="Web Tasarım" title="Penta Yazılım" loading="lazy" width="33" height="30" />
      <img className="penta-logo-y invert" src="https://www.pentayazilim.com/penta-logo/penta-yazilim-y-s-b.png" alt="Penta Yazılım" title="Web Tasarım" loading="lazy" width="20" height="17" />
    </a>
  )
}
