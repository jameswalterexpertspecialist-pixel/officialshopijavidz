# Project memory

## Product intent & audience

- Ecommerce-focused marketing/showcase site: homepage presents storefront designs adapted to device mockups (phone, tablet, laptop, desktop) for multiple ecommerce platforms (Shopify, WooCommerce, Etsy, Amazon, Wix) with 1:1 image-to-device mapping.
- Homepage includes an interactive globe element and a "brand film" video section (first/hero video was removed earlier by preference).

## Brand personality & voice

- Polished, production-quality presentation tone.

## Visual design & UX direction

- Homepage hero is image-led; later brand film video section retained.
- Device mockup pattern: preserve the 1:1 image-to-device mapping and responsiveness across all four device views per showcase item.
- Globe: realistic interactive sphere — world-map texture, lighting, lat/long grid, atmospheric rim/glow, auto-rotation; drag/touch rotate with inertia, vertical tilt, `touch-action: none` on globe only, arrow-key controls, reduced-motion support.
- Navigation: "Platforms" menu removed from header and footer per user request; the platforms page still exists at a direct link (full removal pending user confirmation).

## Decisions, constraints & rationale

- Stack: Vite + React; JSX, Tailwind classes, React hooks, lucide-react icons only (per `.bolt/prompt`); avoid adding UI/icon/theme packages unless requested.
- Speed/performance work completed (user asked about speed issue): route-level code splitting so homepage loads ~180 kB vs ~560 kB monolith; all five showcase images converted PNG→WebP (hero 1.8 MB → ~127 KB, ~93% reduction); Google Fonts trimmed to used weights (~half); heavy favicon replaced with small logo; brand film buffers only when scrolled into view; off-screen slideshow images lazy-loaded; hero image priority-fetched.
- Use exact uploaded asset filenames (corrections from "copy"-suffixed names were needed to prevent silent image-fallback breakage).
- Globe interactions use native pointer/touch handling and CSS layers — no extra animation packages.
- Production build passes with pages splitting cleanly; pre-existing lint/code-check issues remain on Services page (unrelated, not yet fixed).

## Open questions & assumptions

- Assumed the five uploaded images are final brand assets; WebP versions now used on homepage/showcase — confirm originals aren't needed elsewhere.
- Confirm whether user wants the platforms page fully taken down (menu links removed, direct URL still works).
- Services page lint issues remain unaddressed — confirm whether the user wants them fixed.
- Confirm globe touch behavior doesn't block page scroll elsewhere on mobile (only the globe has `touch-action: none`).