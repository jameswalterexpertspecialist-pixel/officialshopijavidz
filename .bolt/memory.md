# Project memory

## Product intent & audience

- Ecommerce-focused marketing/showcase site: homepage presents storefront designs adapted to device mockups for multiple ecommerce platforms (Shopify, WooCommerce, Etsy, Amazon, Wix) with 1:1 image-to-device mapping.
- Homepage includes an interactive globe element and a "brand film" video section.
- Portfolio page tells the brand story: philosophy, founder/team, journey timeline, testimonials, results, case studies, values.

## Brand personality & voice

- Polished, production-quality presentation tone; professionally arranged long-form storytelling pages.

## Visual design & UX direction

- Hero is image-led; brand film video section retained on the homepage (removed from portfolio page per user request).
- Device mockup pattern: "Five storefronts" section shows each storefront image in a clean wide slideshow frame, auto-advancing every few seconds; no phone/tablet/laptop/desktop tabs. Arrows, slide counter, caption, dots remain. Preserve 1:1 image-to-device mapping.
- Globe: realistic interactive sphere — world-map texture, lighting, lat/long grid, atmospheric rim/glow, auto-rotation; drag/touch rotate with inertia, vertical tilt, `touch-action: none` on globe only, arrow-key controls, reduced-motion support. On small phones it scales down with service labels pulled inside the edges.
- Portfolio page order: intro → philosophy ("All That Matters Is Result") → founder profile (Jacob David) → Meet the Team → Our Journey timeline → client testimonials → results numbers → selected work case studies → case study format → mission & vision → core values → final CTA. Homepage brand film still autoplays when scrolled into view.
- Mobile responsiveness pattern: buttons, section spacing, and headings scale down on small screens; brand film frame height and overlay text scale with viewport; portfolio case study images/cards get reduced heights and font sizes on phones; off-screen images lazy-load on mobile.

## Decisions, constraints & rationale

- Stack: Vite + React; JSX, Tailwind classes, React hooks, lucide-react icons only (per `.bolt/prompt`); avoid adding UI/icon/theme packages unless requested.
- Performance work done: route-level code splitting (homepage ~180 kB vs ~560 kB monolith); showcase images PNG→WebP (hero 1.8 MB → ~127 KB); Google Fonts trimmed to used weights; lightweight favicon; brand film buffers only in view; off-screen slideshows lazy-load; hero image priority-fetched; lazy image loading extended for mobile.
- Use exact uploaded asset filenames (corrections from "copy"-suffixed names were needed to prevent silent image-fallback breakage).
- Globe interactions use native pointer/touch handling and CSS layers — no extra animation packages.
- Navigation: "Platforms" menu removed from header and footer; platforms page still exists at a direct link (full removal pending user confirmation).
- Production build passes; pre-existing lint/code-check issues remain on Services page (unrelated, not yet fixed).

## Open questions & assumptions

- Confirm whether user wants a tap-to-play poster instead of autoplay for the homepage brand film on mobile (offered, unanswered).
- Confirm whether the platforms page should be fully taken down (menu links removed, direct URL still works).
- Services page lint issues remain unaddressed — confirm whether to fix.
- Confirm globe touch behavior doesn't block page scroll elsewhere on mobile (only the globe has `touch-action: none`).
- Assumed the five uploaded images are final brand assets; WebP versions now used on homepage/showcase — confirm originals aren't needed elsewhere.