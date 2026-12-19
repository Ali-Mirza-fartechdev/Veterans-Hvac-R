// Pre-renders every route to static HTML (real content + unique <title>/meta/JSON-LD) for SEO.
import fs from 'node:fs'
import path from 'node:path'
import { pathToFileURL } from 'node:url'

const dist = path.resolve('dist')
const ssr = path.resolve('dist-ssr/entry-server.js')
const { render, seoFor, routes } = await import(pathToFileURL(ssr).href)
const template = fs.readFileSync(path.join(dist, 'index.html'), 'utf8')
const esc = (s) => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;')

function page(url) {
  const seo = seoFor(url)
  const html = render(url)
  let out = template
    .replace(/<title>[\s\S]*?<\/title>/, `<title>${esc(seo.title)}</title>`)
    .replace(/<meta name="description"[^>]*>/, `<meta name="description" content="${esc(seo.description)}" />`)
    .replace(/<meta property="og:title"[^>]*>/, `<meta property="og:title" content="${esc(seo.title)}" />`)
    .replace(/<meta property="og:description"[^>]*>/, `<meta property="og:description" content="${esc(seo.description)}" />`)
    .replace(/<meta property="og:url"[^>]*>/, `<meta property="og:url" content="${seo.canonical}" />`)
    .replace(/<link rel="canonical"[^>]*>/, `<link rel="canonical" href="${seo.canonical}" />`)
  const ld = seo.ld.map((o) => `<script type="application/ld+json" data-ld="page">${JSON.stringify(o).replace(/</g, '\\u003c')}</script>`).join('\n    ')
  out = out.replace('</head>', `    ${ld}\n  </head>`)
  out = out.replace('<div id="root"></div>', `<div id="root">${html}</div>`)
  return out
}

for (const r of routes) {
  const file = r === '/' ? path.join(dist, 'index.html') : path.join(dist, r, 'index.html')
  fs.mkdirSync(path.dirname(file), { recursive: true })
  fs.writeFileSync(file, page(r))
  console.log('prerendered', r)
}
fs.writeFileSync(path.join(dist, '404.html'), page('/__not-found__'))

const today = new Date().toISOString().slice(0, 10)
const urls = routes.map((r) => `  <url><loc>${seoFor(r).canonical}</loc><lastmod>${today}</lastmod><priority>${r === '/' ? '1.0' : r.split('/').length > 2 ? '0.7' : '0.8'}</priority></url>`).join('\n')
fs.writeFileSync(path.join(dist, 'sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`)
fs.rmSync(path.resolve('dist-ssr'), { recursive: true, force: true })
console.log('sitemap.xml written —', routes.length, 'pages')
