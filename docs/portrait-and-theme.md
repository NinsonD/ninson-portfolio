# Portrait and theme

Theme: ink navy #101826, deep slate #182438, cool white #F2F5FA, muted blue-grey #99A8BE, electric blue #6C8CFF. Tokens live at the beginning of `app/globals.css`.

Type roles: Bricolage Grotesque display, DM Sans body and utility labels. Fonts load from Google Fonts with system fallbacks.

Hero source: the user-supplied dark-shirt-and-sunglasses portrait, `WhatsApp Image 2026-10-16 at 9.36.20 AM.jpeg`.

The built-in image generation/editing tool was used to remove the background. Final asset: `public/assets/ninson-cutout.webp`; PNG source output retained as `public/assets/ninson-cutout.png`. The original JPEG remains untouched. The WebP retains transparency and is about 309 KB.

Final edit prompt:

> Edit this exact portrait for a professional developer portfolio. Remove ONLY the background and output a clean high-resolution transparent PNG cutout of the same person from hair through bottom of shirt. Preserve the exact real facial identity, hair, sunglasses, expression, head pose, body pose, crossed arms, clothes, skin texture, lighting and proportions. Fine natural hair edges and accurate soft anti-aliasing. Do not beautify, retouch, redraw the face, add objects, shadows, text, logos or any background. The full person currently visible in the source should remain visible, with a small transparent margin.

The site applies a reversible cool colour treatment, blue backlight, bottom fade and parallax in CSS/GSAP. The About photograph uses the user's blue-shirt/headphones portrait with a restrained blue monochrome treatment. The third portrait remains unused in this version.
