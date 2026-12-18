# Veterans HVAC/R — website

React + Vite + GSAP + Lenis. Pages: Home, About Us, Services, Contact Us (content from veteranshvacr.com).
No WebGL / Three.js — real photos only.

## Run / build
```bash
npm install
npm run dev      # local
npm run build    # outputs /dist
```

## Deploy
- **Vercel / Netlify**: import the repo, build command `npm run build`, output `dist` (SPA rewrites are in `vercel.json`).
- **Any static host**: upload the contents of `dist/` and route all paths to `index.html`.

## Things to set (src/data/site.js)
- `instagram` — your Instagram profile URL.
- `formEndpoint` — a Formspree URL (https://formspree.io/f/xxxx) to receive form messages by email. If empty, the form opens the visitor's email app addressed to veteranshvacr@gmail.com.

## Images (public/images)
Cropped from the live-site screenshots. For sharper results replace the same filenames with the original
files: owner.jpg, van-night.jpg, van-day.jpg, install.jpg, refrigeration.jpg, ventilation.jpg, rooftop.jpg,
walk-in.jpg, logo-full.png, mark.png (transparent logo mark).

## Animations
Kinetic typography (src/lib/useReveals.js, Marquee.jsx) · Parallax (Photo.jsx) · Liquid motion
(Photo.jsx ripple, Transition.jsx liquid page wipe, liquid buttons) · Overshoot easing (back.out throughout) ·
Image accordion (ImageAccordion.jsx) · 3D parallax (Hero3D.jsx, tilt photos).
Reduced-motion users get a static, fully readable site.
