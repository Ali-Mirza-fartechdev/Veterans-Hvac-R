# Veterans HVAC/R — website

React + Vite + GSAP + Lenis. 17 pre-rendered pages for SEO. No WebGL / Three.js — real photos only.

## Pages
Home · About Us · Services (hub) · 8 service pages · Commercial HVAC · Residential HVAC · Service Area · FAQ · Free Estimate · Contact Us

Each page has its own title, meta description, canonical URL, Open Graph tags and JSON-LD (LocalBusiness, Service, FAQPage, BreadcrumbList).
`npm run build` pre-renders every route to static HTML (dist/<route>/index.html) and writes dist/sitemap.xml.

## Run / build
```bash
npm install
npm run dev      # local development
npm run build    # production build -> /dist (pre-rendered)
```

## Deploy
- **Vercel / Netlify**: import the repo; build command `npm run build`, output directory `dist` (vercel.json included).
- **Any static host**: upload the contents of `dist/`.

## Edit content
- Business details, Instagram URL, form endpoint: `src/data/site.js`
- Service-page and landing-page copy, FAQs: `src/data/content.js`
- SEO titles/descriptions for Home/About/Services/FAQ/Contact: `src/seo.js`
- Free-estimate popup options: `src/data/estimate.js`

## Free-estimate form
Set `formEndpoint` in `src/data/site.js` to a Formspree URL to receive requests by email. If empty, the form opens
the visitor's email app addressed to veteranshvacr@gmail.com with the details filled in.

## Images (public/images)
Replace the same filenames with the original high-resolution photos: owner.jpg, van-night.jpg, van-day.jpg, install.jpg,
refrigeration.jpg, ventilation.jpg, rooftop.jpg, walk-in.jpg, avatar.jpg, logo-full.png, mark.png.
