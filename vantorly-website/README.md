# Vantorly — Digital Marketing Agency Website

Static website: 27 HTML pages, one shared stylesheet and script. No build step.

## Run it
Open `index.html` in a browser, or serve the folder with any static host
(Netlify, Vercel, GitHub Pages, cPanel, etc.). For local testing:
`python3 -m http.server` then visit http://localhost:8000

## Files
- `*.html` — all pages (home, about, services, 10 service pages, industries, 4 industry pages, portfolio, case studies, blog, contact, pricing, FAQ, privacy, terms, 404)
- `assets/site.css` — all styles + global colour tokens (CSS variables)
- `assets/site.js` — theme switcher, header, GSAP mega menus, mobile menu, Lenis, GSAP scroll animations
- `assets/theme-config.js` — the site's default theme (one line)
- `assets/home.js` — homepage-only interactions (hero badges, sliders, FAQ chat, etc.)
- `ai-photo.webp` — photo from Unsplash (https://unsplash.com/photos/Nnv0DHFG1Ds, Unsplash License)

## Libraries (loaded from CDN)
GSAP 3.13 + ScrollTrigger + SplitText, Lenis 1.1.13, Google Fonts (Outfit, Poppins).

## Default theme
Open `assets/theme-config.js` and change `window.VANTORLY_DEFAULT_THEME`
(light, dark, ocean, violet, night, emerald, crimson, royal, custom). Every new visitor
sees that theme first, on every page.
Visitors can also pick their own Primary and Accent colours under "Custom" in the colour panel.
The "Set as default" button in the colour panel only saves a default in your own browser.

## Theme colours
Edit the palettes in `assets/site.js` (PALS array) and the tokens at the top of the
"GLOBAL DESIGN TOKENS" block in `assets/site.css`. Changes apply to every page.

## Before launch, replace
- Contact email, phone, address and social profile links (placeholders)
- Sample portfolio projects, case study results, prices and stats (marked "sample")
- Forms are demo only: connect them to your email service or CRM
- Privacy Policy and Terms are templates: have them reviewed by a lawyer
- Check trademark/domain availability for the name "Vantorly"
