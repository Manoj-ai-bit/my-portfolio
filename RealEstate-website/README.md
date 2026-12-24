# RealEstate — Website

Static website: plain HTML, CSS and JavaScript. No build step needed.

## Open it
- Double-click `index.html`, or upload the whole folder to any web host (Netlify, Vercel, cPanel, an S3 bucket, etc.).
- Keep the folder structure as it is: the pages load `css/`, `js/` and `img/` by relative path.
- An internet connection is needed for Google Fonts and the animation libraries (GSAP, Lenis), which load from the jsDelivr CDN.

## Pages
| File | Page |
|---|---|
| `index.html` | Home: 3D residence ring, map hero, all home sections, welcome popup |
| `residences.html` | All residences with filters (`?cat=villa`, `modern`, `penthouse`, `offmarket`), search and sort |
| `property.html` | Residence detail (`property.html?id=0` … `id=11`) |
| `advisory.html` | Services (`#buyer`, `#seller`, `#design`, `#interior`, `#build`), `#process`, `#tiers` |
| `about.html` | Philosophy, values, numbers, `#offices` |
| `stories.html` | Client stories |
| `faq.html` | FAQ with category tabs and search |
| `contact.html` | Contact form, `#viewing`, `#offices` |
| `legal.html` | `#privacy`, `#fair-housing`, `#accessibility` |

## Files
- `index.html`: the home page carries its own styles and scripts inline.
- `css/site.css`: styles for the inner pages.
- `js/site.js`: shared behaviour for the inner pages (header, mega menus, mobile menu, booking form, welcome popup) plus the residence, review and FAQ data.
- `img/`: all images.

To edit a residence (name, price, location, specs, description), change the `window.PROPS` list. It appears in both `index.html` and `js/site.js`, so update both.

## Before going live
1. **Forms:** the booking form and the contact form are not connected to anything yet. They show a thank-you message only. Connect them to your email service, CRM or form backend (for example Formspree, HubSpot or your own server).
2. **Reviews and portraits:** four reviews are marked "Sample review", and all client portrait photos are stock placeholders. Replace them with real client reviews and photos, used with permission.
3. **Legal text:** `legal.html` is template text. Have your legal counsel review and complete it.
4. **Business details:** check the email address, office addresses, DRE number and the portfolio numbers (140+, 98%, $2.4B, 18x), and update them to your real details.
5. **Social links:** none are included. Add your profile URLs to the footer if you want them.

## Image credits
Property and portrait photography from [Unsplash](https://unsplash.com), used under the Unsplash License.
