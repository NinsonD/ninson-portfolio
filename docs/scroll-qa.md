# Scroll regression check — 16 October 2026

## Reproduced defect

At an intermediate transition the original Skyline card had `filter: brightness(0.2887)` even though the target was brightness 0.68. Interpolation from CSS `none` caused the panel to go nearly black and then brighten again. The animation also used the next sticky, transformed card as its measurement source, making recalculation dependent on scroll position.

## Fixes

- Replaced full-card brightness filters with a separate overlay, explicitly animated from opacity 0 to 0.12.
- Added zero-height normal-flow scroll markers independent of the sticky cards.
- Reduced stacking scale from 0.95 to 0.98 and added a short 0.25 second scrub catch-up.
- Reduced hero and marquee catch-up from 1 second to 0.35 seconds.
- Disabled card stacking on viewports below 780px high and at mobile widths, avoiding clipped card content.
- Kept revealed content visible when rebuilding motion preferences.
- Deferred layout refreshes safely and cleaned up responsive animation contexts and pending font callbacks.
- Reserved the scrollbar gutter to avoid layout shifts while opening project dialogs.
- Closed the mobile menu on desktop resize and kept header scroll state independent of animation preferences.

## Browser evidence

- Desktop 1280 × 900: eight forward and eight reverse scroll samples across all four featured projects. Every card retained opacity 1 and filter none; overlay opacity stayed within 0–0.12 and reversed consistently.
- Short desktop 1280 × 650: cards use normal relative positioning with no filters.
- Mobile 390 × 844: five forward scroll samples through featured projects. All card opacities stayed at 1, filters stayed none, and no horizontal overflow was observed.
- Modal open/close: body, header and visible-card widths and portrait position remained unchanged.
- Gallery filtering: marker offsets remained 1726, 2364, 3001, 3639 before and after filtering.
- TypeScript validation passed. Production build checked before handoff.

This covers the current local version and the tested browser sizes, rather than a claim that every browser/device has been exhaustively tested.

## Dedicated project pages — 2026-10-16

- Production build generated all 11 project routes successfully.
- Browser verified: home project link to Skyline; next project navigation; All work returning to the work anchor; mobile Skyline page at 390px; motion-off project navigation; no browser errors during inspected navigation.
- Corrected scroll retention between projects by using native Next navigation scroll handling and resetting the position behind the transition curtain.
- Remaining projects intentionally retain placeholder visuals pending the user's screenshots and recordings.

- Autoplay update: browser confirmed muted looping playback without a click (time advanced to 7.69s), then paused offscreen. Native playback controls and a labelled pause button remain available. Browser reported no warnings or errors for Skyline during the checked scroll sequence.

## Current uploads integrated

Added five complete media sets alongside Skyline: Zentry Gaming, Mojito Cocktails, ARK Packaging Industries, Al Namariq Group and Knauf Quotation System. Each set contains four desktop screenshots, two mobile screenshots and one recording. PNG originals (18.47 MB) were converted to WebP (3.02 MB); videos retain their supplied MP4 files.

Production build passed for all 11 routes. Browser checks confirmed autoplay with no playback errors for Mojito, ARK, Al Namariq Group and Knauf. Knauf mobile frames loaded at 390px with no horizontal overflow. All generated media references resolve to files.

## iOS symbol rendering — 2026-10-17

Replaced Unicode arrow and starburst ornaments with inline SVGs across the wordmark, marquee, footer, project pages, route curtain, and placeholder visuals. Preview hover captions now use a real SVG arrow rather than CSS text. Production build passed. At 390px the header contains an SVG arrow and all six marquee separators are SVGs, with no emoji-prone text remaining in those elements and no horizontal overflow. This check used a responsive browser viewport; a physical iPhone was not available.

## Cloud / DevOps profile update — 2026-10-27

Added Cloud & DevOps Engineer alongside Full Stack Developer in the hero, intro, About, contact, transition footer and page metadata. Added Linux, Docker, GitHub CI/CD, cloud hosting, DNS/SSL and server-support icon tiles. Infrastructure responsibilities remain under the existing Al Namariq role; its start date is corrected to the user's previously confirmed July 2025. Scope reflects the previously confirmed two-person IT team, Oracle-hosted Frappe and local Focus server support, without introducing unconfirmed cloud vendors or certifications.

Production build passed. Browser checked the headline and Cloud & DevOps group at 390px, with all new logos loaded, no horizontal overflow and no console errors. Desktop layout also reviewed.

## Expanded projects and LinkedIn synchronization

- Added four verified project case studies, bringing the portfolio total to 15 while preserving the four featured selections.
- Added an Applications archive filter and derived navigation/archive counts from project data.
- Confirmed four application rows in the filter, each new route's title/link/status/highlights, SupplyDesk image loading, and no horizontal overflow at 390px. No browser warnings/errors were captured in the inspected sequence.
- Verified LinkedIn contained the 11 newly added entries plus its four existing projects, with 15 distinct edit-project labels. Dates and unconfirmed metrics were not invented; existing entries remained intact.
- Case-study sources: https://github.com/NinsonD/namariq-supplydesk ; https://github.com/NinsonD/erp-partner-portal-showcase ; https://github.com/NinsonD/al-namariq-quotation-system ; https://github.com/NinsonD/gypsum-acoustic-calculator .
