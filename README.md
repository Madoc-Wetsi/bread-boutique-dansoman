# Bread Boutique Dansoman — Website

A single-page, mobile-first marketing + ordering site for **Bread Boutique Dansoman**
(Ghanaian bakery · 6 25th St, Dansoman, Accra · Plus Code HP7J+C6 · 4.4★ / 58 Google reviews).

## Run it

No build step — it's plain HTML/CSS/JS.

```bash
# Option 1: just double-click index.html

# Option 2: serve it (any static server works)
python -m http.server 8099
# → http://127.0.0.1:8099/index.html
```

## Files

| File | Purpose |
|------|---------|
| `index.html` | All page sections, semantic markup, Tailwind CDN config |
| `styles.css` | Design tokens, buttons, cards, form fields, animations |
| `app.js` | Product catalogue, live order state, validation, WhatsApp message builder |

## Design tokens

| Token | Value | Used for |
|-------|-------|----------|
| Golden ochre | `#C68B33` | Top nav bar, accents, badges, avatars |
| Espresso | `#2B1B12` | Headings, Add-to-Order / submit buttons, footer |
| Cream | `#F7F1E5` | Page background |
| White | `#FFFFFF` | Product cards, form cards |
| Sand | `#D8B88A` | Order & Delivery section container |

## Page sections

1. **Top nav** — stacked “Bread Boutique Dansoman” brand on ochre, center links
   (Our Breads · Pre-order · Reviews · Location), espresso “WhatsApp Order” pill → `wa.me/233555668899`
2. **Hero** — headline, 4.4★ / 58 reviews trust badge, service badges (Takeaway · Delivery · Advance Pre-orders)
3. **“Our Signature Ghanaian Breads” grid** — exactly 8 items (Butter, Sugar, Milk, Tuna, Coconut,
   Fruit, Marble breads + Burger Rolls with a top-left **Pre-order** badge);
   4-col desktop / 2-col tablet / 1–2 col mobile; each card: photo, title, description, dark-brown
   **Add to Order** button
4. **Order & Delivery** (`#D8B88A` container) — live selected items with manual qty steppers,
   2-column form (Name · Phone Number · Delivery Address/landmark · Delivery/Pickup dropdown),
   full-width espresso button **Send Order via WhatsApp (055 566 8899)** → validates the fields and
   opens `https://wa.me/233555668899?text=…` with a formatted order summary
5. **Reviews strip** — 4.4★ rating card + compact testimonials (fresh out of the oven, friendly
   staff, pre-ordered burger rolls)
6. **Footer location bar** — 6 25th St address, daily hours (6:30 AM – 9:00 PM), click-to-call
   055 566 8899, interactive Google Maps preview + directions link

## Notes / easy edits

- **Images** are hotlinked from Wikimedia Commons / Flickr (commercial-use licensed, verified
  loading): soft Ghanaian-style tin loaves, sliced filled loaves and golden buns — no European
  crusty sourdough. Swap the `img` values in `PRODUCTS` (`app.js`) for the bakery's own photos
  before launch; a fallback image handles broken links.
- **WhatsApp number** is configured once as `WHATSAPP_NUMBER` at the top of `app.js`.
- **Hours** shown in the footer (6:30 AM – 9:00 PM daily) are placeholders — update in
  `index.html` if the real hours differ.
- **Tailwind** is loaded from the CDN for prototyping. For production, compile it with the
  Tailwind CLI/PostCSS and drop in the built stylesheet instead of the CDN `<script>`.
