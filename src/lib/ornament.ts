/** The ornaments of the program (Naqsh, Girih), drawn again for the web. */
const star = (x: number, y: number, r: number, k = 0.765) => [...Array(16)].map((_, i) => { const a = (i * Math.PI) / 8, q = i % 2 ? r * k : r; return `${i ? 'L' : 'M'}${(x + q * Math.cos(a)).toFixed(2)} ${(y + q * Math.sin(a)).toFixed(2)}` }).join('') + 'Z'
const uri = (svg: string) => `url("data:image/svg+xml,${encodeURIComponent(svg)}")`

/** The frame of a dish card: small arches along the sides, a star in every corner. */
export function frame(colour: string) {
  const teeth = [0, 1, 2].map(i => { const a = 14 + i * 8; return [`M${a} 4.5h8l-4 4.6z`, `M${a} 47.5h8l-4 -4.6z`, `M4.5 ${a}v8l4.6 -4z`, `M47.5 ${a}v8l-4.6 -4z`].join('') }).join('')
  const corners = [[7, 7], [45, 7], [7, 45], [45, 45]].map(([x, y]) => star(x, y, 5.6, 0.72)).join('')
  return uri(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 52 52" width="52" height="52"><g fill="none" stroke="${colour}" stroke-width="1.15"><path d="${teeth}"/><path d="${corners}"/></g></svg>`)
}
/** The wall of a Samarkand portal: eight-pointed stars that touch, so that crosses are left between them. */
export const lattice = (colour: string, cell = 96) => uri(`<svg xmlns="http://www.w3.org/2000/svg" width="${cell}" height="${cell}"><path fill="none" stroke="${colour}" stroke-width="1.1" d="${star(cell / 2, cell / 2, cell / 2)}${star(cell / 2, cell / 2, cell * 0.26)}"/></svg>`)
