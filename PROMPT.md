# Build prompt: United India Fabrics website

Use this prompt to rebuild or extend the site with any AI coding tool.

---

You are building a **minimal, one-page, static website** for **United India Fabrics (UIF)**, a powerloom manufacturer of **cotton, PC (polyester–cotton) and polyester grey fabric** in **Malegaon, Maharashtra**, established **2019**. The owner, **Faizee Salman**, shows the site to 5–10 buyers a month in his office on a laptop, tablet or phone. The page should read like a sales conversation and end with one action: **message him on WhatsApp**.

## Tech constraints
- Plain **HTML + CSS + vanilla JS**. No framework, no build step, no tracking.
- Files: `index.html`, `css/styles.css`, `js/main.js`, `assets/` (logo, artwork, favicon).
- Must work when hosted on **GitHub Pages** from the repo root (relative paths only, include `.nojekyll`).
- Fonts from Google Fonts: **Josefin Sans** (headings, matches the logo lettering), **Nunito Sans** (body), **Noto Nastaliq Urdu** (Urdu).

## Brand
- Use the existing logo as-is (`assets/logo.jpg`, the needle-and-thread badge: "EST. 2019 · UNITED INDIA FABRICS · COMMITTED TO YOU").
- Colours: logo blue `#1D5BA8`, pale sky `#DBE8F7` and `#F1F6FC` backgrounds, ink `#13233F`, WhatsApp green `#1C8A4F`, white.
- Mood: calm, trustworthy manufacturer. Not flashy. Lots of white space. The blue-and-white silk artwork appears in the hero. Small blue squares from the visiting card can decorate the contact band.

## Contact facts
- Phone / WhatsApp: **+91 90286 65550** → `https://wa.me/919028665550?text=<greeting>`
- Email: **unitedindiafabrics@gmail.com**
- Address: **188/1/2/2, Devi Ka Malla, Malegaon 423203, Maharashtra**
- Google Maps search link for the address.

## Do NOT show
Fabric specs, loom count, capacity, client names.

## Page structure (one page, top to bottom)
1. **Sticky top bar**: white with a blur backdrop. Small logo plus "UNITED INDIA FABRICS", links About · Fabrics · Contact (hidden under 760px), and an **EN / اردو** pill toggle that is always visible.
2. **Hero**: large centred logo on the silk artwork. Headline "Grey fabric, woven in Malegaon". Line "Powerloom manufacturers of cotton, PC and polyester grey fabric since 2019." A green "Chat on WhatsApp" button and an outlined "See our fabrics" button. Always light, even in dark mode.
3. **About** (`#about`): title "A Malegaon weaving house". Two paragraphs: Malegaon is one of India's major powerloom centres; UIF was founded in 2019 to carry that tradition forward. Three fact tiles: 2019 Established · 3 Fabric types · Malegaon, Nashik. A dashed placeholder box for the founder story (pending).
4. **What is grey fabric?**: "Grey (or greige) fabric is cloth taken straight off the loom, before it is bleached, dyed, printed or finished." Five steps with arrows: Yarn → Powerloom weaving → Grey fabric → Processing → Finished fabric. Steps 2 and 3 are filled blue and tagged "Our work". The steps become a vertical list on phones.
5. **What we weave** (`#fabrics`): three cards (Cotton, PC, Polyester), each topped with a CSS woven-texture swatch. A note bar reads "Widths, counts and constructions are shared on request." with an "Ask for details" WhatsApp button.
6. **Why buyers work with us**: Direct from the manufacturer (no middlemen) · Three fabrics, one source · Rooted in Malegaon, weaving since 2019. Three columns, each with a blue top rule.
7. **Contact** (`#contact`): full-width brand-blue band. "Let's talk fabric" / "Message us on WhatsApp for quality, quantity and pricing." A white WhatsApp button on the left and icon rows on the right (phone, WhatsApp, email, address, Open in Google Maps).
8. **Footer**: "© 2026 United India Fabrics · Malegaon, Maharashtra · Committed to you" on a dark blue strip.

## Behaviour
- **Language toggle**: switches all copy to Urdu and sets `dir="rtl"` on `<html>`. Phone, email and address stay in English (LTR). The choice is remembered in `localStorage`, wrapped in try/catch.
- **WhatsApp**: every button opens the same chat with a pre-typed greeting in the current language.
- **Responsive**: multi-column on desktop. One column under 820px. Under 760px the nav links hide and a floating round WhatsApp button appears at the bottom right.
- **Accessibility**: tap targets of at least 44px, visible `:focus-visible` outlines, logo alt text, the logo fade-in disabled under `prefers-reduced-motion`, semantic landmarks.
- **Performance**: no JS framework, images sized sensibly, `loading="lazy"` below the fold.

Keep it minimal: no carousels, no pop-ups, no animations beyond a gentle logo fade.
