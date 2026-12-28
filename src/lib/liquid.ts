import { useEffect, type RefObject } from 'react'

/**
 * Glass that bends what lies behind it. A map of the pane is drawn in which every point near the rim says from where the light comes, and the browser moves the backdrop by it.
 * Only Chromium can do that behind an element; elsewhere the pane stays frosted, which is set in the style sheet.
 */
export function useLiquid(pane: RefObject<HTMLElement | null>, id: string, rim = 26, pull = 74) {
  useEffect(() => {
    const el = pane.current; if (!el) return
    const brands = (navigator as Navigator & { userAgentData?: { brands: { brand: string }[] } }).userAgentData?.brands
    const weak = ((navigator as Navigator & { deviceMemory?: number }).deviceMemory ?? 8) < 4
    if (!brands?.some(b => b.brand === 'Chromium') || weak || matchMedia('(prefers-reduced-transparency: reduce)').matches) return
    const image = document.getElementById(id + '-map'); if (!image) return
    const canvas = document.createElement('canvas'), half = 0.5
    const draw = () => {
      const w = el.offsetWidth, h = el.offsetHeight; if (!w || !h) return
      const r = Math.min(parseFloat(getComputedStyle(el).borderTopLeftRadius) || 0, h / 2), cw = (canvas.width = Math.ceil(w * half)), ch = (canvas.height = Math.ceil(h * half)), c = canvas.getContext('2d')!, data = c.createImageData(cw, ch), d = data.data
      for (let y = 0; y < ch; y++) for (let x = 0; x < cw; x++) {
        // How deep the point lies inside the rounded pane, and which way the nearest edge is.
        const px = (x + 0.5) / half - w / 2, py = (y + 0.5) / half - h / 2, qx = Math.abs(px) - (w / 2 - r), qy = Math.abs(py) - (h / 2 - r), ox = Math.max(qx, 0), oy = Math.max(qy, 0), out = Math.hypot(ox, oy), depth = r - out - Math.min(Math.max(qx, qy), 0)
        let nx = 0, ny = 0; if (out > 0) { nx = ox / out; ny = oy / out } else if (qx > qy) nx = 1; else ny = 1
        const t = Math.min(Math.max(depth / rim, 0), 1), bend = 1 - Math.sqrt(1 - (1 - t) * (1 - t)), i = (y * cw + x) * 4
        d[i] = 128 - Math.sign(px) * nx * bend * 127; d[i + 1] = 128 - Math.sign(py) * ny * bend * 127; d[i + 2] = 128; d[i + 3] = 255
      }
      c.putImageData(data, 0, 0); image.setAttribute('href', canvas.toDataURL()); image.setAttribute('width', String(w)); image.setAttribute('height', String(h))
      el.style.setProperty('backdrop-filter', `url(#${id})`)
    }
    document.getElementById(id + '-bend')?.setAttribute('scale', String(pull))
    let frame = 0; const watch = new ResizeObserver(() => { cancelAnimationFrame(frame); frame = requestAnimationFrame(draw) }); watch.observe(el)
    return () => { watch.disconnect(); cancelAnimationFrame(frame); el.style.removeProperty('backdrop-filter') }
  }, [pane, id, rim, pull])
}
