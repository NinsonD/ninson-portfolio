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
