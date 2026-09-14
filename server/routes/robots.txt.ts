// Archivo estatico de una linea: no amerita un modulo de sitemap/SEO aparte.
export default defineEventHandler((event) => {
  setHeader(event, 'content-type', 'text/plain; charset=utf-8')
  return ['User-agent: *', 'Allow: /', 'Disallow: /dashboard', 'Sitemap: https://bruma.example.com/sitemap.xml'].join('\n')
})
