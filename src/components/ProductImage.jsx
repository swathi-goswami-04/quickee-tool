import Art from './Art'

// Photos live in src/assets/products/ and are named by product id: 0.jpg, 1.jpg, ... (jpg, png, webp or avif).
// A product with no photo yet falls back to its generated orbit art.
const files = import.meta.glob('../assets/products/*.{jpg,jpeg,png,webp,avif}', {eager: true, query: '?url', import: 'default'})
const byId = {}
Object.entries(files).forEach(([path, url]) => { const m = path.match(/\/(\d+)\.[a-z]+$/); if (m) byId[+m[1]] = url })

export default function ProductImage({id, alt = ''}) {
  const src = byId[id]
  return src ? <img src={src} alt={alt} loading="lazy" style={{display: 'block', width: '100%', height: '100%', objectFit: 'cover'}} /> : <Art id={id} />
}
