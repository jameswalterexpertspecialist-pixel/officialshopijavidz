# Project memory

## Product intent & audience

- Ecommerce-focused marketing/showcase site: homepage presents storefront designs adapted to device mockups (phone, tablet, laptop, desktop) for multiple ecommerce platforms (Shopify, WooCommerce, Etsy, Amazon, Wix) with 1:1 image-to-device mapping.
- Homepage includes an interactive globe element and a "brand film" video section (retained by preference; the first/hero video was removed).

## Brand personality & voice

- Polished, production-quality presentation tone.

## Visual design & UX direction

- Homepage hero is image-led; later brand film video section retained.
- Device mockup pattern: preserve the 1:1 image-to-device mapping and responsiveness across all four device views per showcase item.
- Globe: realistic interactive sphere (not image panning) — moving world-map texture, lighting, lat/long grid detail, atmospheric rim/glow, shadow, continuous auto-rotation. Interaction: mouse drag + touch swipe rotate, vertical tilt, drag inertia/momentum after release, `touch-action: none` on globe so swipes rotate instead of scrolling the page, arrow-key controls, reduced-motion support.

## Decisions, constraints & rationale

- Stack: Vite + React; JSX, Tailwind classes, React hooks, lucide-react icons only (per `.bolt/prompt`); avoid adding UI/icon/theme packages unless requested.
- Use exact uploaded asset filenames (corrections from "copy"-suffixed names were needed to prevent silent image-fallback breakage).
- Removed first homepage video; kept later brand film.
- Production build passes; pre-existing lint/code-check issues remain on Services page (unrelated, not yet fixed).
- Globe interactions implemented with native pointer/touch handling and CSS layers — no extra animation packages added.

## Open questions & assumptions

- Assumed the five uploaded images are final brand assets for the showcase.
- Services page lint issues remain unaddressed — confirm whether the user wants them fixed.
- Confirm globe touch behavior doesn't block page scroll elsewhere on mobile (only the globe itself has `touch-action: none`).