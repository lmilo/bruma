// Sitio pequeno y estatico en cuanto a rutas publicas: un sitemap a mano
// alcanza, no hace falta un modulo que lo genere dinamicamente.
const SITE_URL = 'https://bruma.example.com'
const RUTAS_PUBLICAS = ['/', '/login', '/registro']

export default defineEventHandler((event) => {
  setHeader(event, 'content-type', 'application/xml; charset=utf-8')
  const urls = RUTAS_PUBLICAS.map((ruta) => `  <url><loc>${SITE_URL}${ruta}</loc></url>`).join('\n')
  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>`
})
