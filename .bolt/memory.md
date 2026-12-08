# Project memory

## Product intent & audience

- Ecommerce-focused marketing/showcase site: homepage presents storefront designs adapted to device mockups for multiple ecommerce platforms (Shopify, WooCommerce, Etsy, Amazon, Wix) with 1:1 image-to-device mapping.
- Homepage includes an interactive globe element and a "brand film" video section (hero video removed earlier by preference).

## Brand personality & voice

- Polished, production-quality presentation tone.

## Visual design & UX direction

- Hero is image-led; brand film video section retained later on the page.
- Device mockup pattern (updated): the "Five storefronts" section no longer shows phone/tablet/laptop/desktop selector tabs — each storefront mockup displays its full image naturally in a clean wide slideshow frame, auto-advancing every few seconds. Arrows, slide counter, caption, and dots remain. Preserve the 1:1 image-to-device mapping and responsiveness in any device-specific contexts elsewhere.
- Globe: realistic interactive sphere — world-map texture, lighting, lat/long grid, atmospheric rim/glow, auto-rotation; drag/touch rotate with inertia, vertical tilt, `touch-action: none` on globe only, arrow-key controls, reduced-motion support.
- Navigation: "Platforms" menu removed from header and footer; the platforms page still exists at a direct link (full removal pending user confirmation).

## Decisions, constraints & rationale

- Stack: Vite + React; JSX, Tailwind classes, React hooks, lucide-react icons only (per `.bolt/prompt`); avoid adding UI/icon/theme packages unless requested.
- Performance work done: route-level code splitting (homepage ~180 kB vs ~560 kB monolith); showcase images PNG→WebP (hero 1.8 MB → ~127 KB); Google Fonts trimmed to used weights; lightweight favicon; brand film buffers only in view; off-screen slideshows lazy-load; hero image priority-fetched.
- Use exact uploaded asset filenames (corrections from "copy"-suffixed names were needed to prevent silent image-fallback breakage).
- Globe interactions use native pointer/touch handling and CSS layers — no extra animation packages.
- Production build passes; pre-existing lint/code-check issues remain on Services page (unrelated, not yet fixed).

## Open questions & assumptions

- Assumed the five uploaded images are final brand assets; WebP versions now used on homepage/showcase — confirm originals aren't needed elsewhere.
- Confirm whether user wants the platforms page fully taken down (menu links removed, direct URL still works).
- Services page lint issues remain unaddressed — confirm whether to fix.
- Confirm globe touch behavior doesn't block page scroll elsewhere on mobile (only the globe has `touch-action: none`).