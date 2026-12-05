# Project memory

## Product intent & audience

- Ecommerce-focused marketing/showcase site: homepage presents storefront designs adapted to device mockups (phone, tablet, laptop, desktop) for multiple ecommerce platforms.
- Homepage features a device-mockup showcase mapping five uploaded storefront images to Shopify, WooCommerce, Etsy, Amazon, and Wix labels.
- A later "brand film" video section is intentionally retained on the homepage; the first/hero video was removed per user preference.

## Brand personality & voice

- Polished, production-quality presentation tone (implied by showcase structure and platform labeling).

## Visual design & UX direction

- Homepage hero area previously used video; now image-led.
- Device mockup pattern: each platform's storefront image is embedded in the matching device frame (phone image in phone mockup, tablet in tablet, laptop in laptop, desktop in desktop) — preserve this 1:1 image-to-device mapping in future edits.
- Responsive behavior expected across all four device views per showcase item.

## Decisions, constraints & rationale

- Stack: Vite + React; JSX, Tailwind classes, React hooks, lucide-react icons only (per `.bolt/prompt`); avoid adding UI/icon/theme packages unless requested.
- Uploaded asset filenames matter: references were corrected from "copy"-suffixed names to the original filenames to prevent silent image-fallback breakage. Keep using exact uploaded filenames.
- Removed the first homepage video; kept the later brand film.
- Production build passes; known pre-existing lint/code-check issues remain on the Services page (unrelated, not yet fixed).

## Open questions & assumptions

- Assumed the five uploaded images are final brand assets for the showcase.
- Services page lint issues remain unaddressed — confirm whether the user wants them fixed.
- "Work on previous update that didn't update completely" is treated as resolved for the mockup/image swap; confirm no other stale sections remain.