# Adding project screenshots and recordings

All eleven selected projects and live links are in `lib/projects.ts`.

The four featured entries stay in the approved order: 26, 20, 40, 43. Gallery entries: 35, 33, 32, 30, 29, 25, 21.

Place screenshots or videos in `public/projects/` and add a `media` property to the relevant project:

```ts
media: {
  kind: 'image',
  src: '/projects/skyline-desktop.webp',
  alt: 'Skyline Decor homepage showing the featured interiors',
}
```

For a screen recording:

```ts
media: {
  kind: 'video',
  src: '/projects/skyline-recording.mp4',
  poster: '/projects/skyline-desktop.webp',
  alt: 'Screen recording of the Skyline Decor website',
}
```

The featured panel and project dialog will use the supplied media automatically. Videos have user controls and do not autoplay. Until a media entry exists, a clearly marked illustrative concept is shown. Gallery rows intentionally remain a compact index.

Use WebP or AVIF screenshots where practical, with desktop widths around 1600–2000 pixels. Trim recordings to relevant interactions and omit confidential information. Detailed roles, stack and project copy can be refined in the same project data file.

## Multiple screenshots and a recording

Use `media` for the featured cover and `gallery` for the project details. Skyline Decor provides a working example in `lib/projects.ts`: its cover uses the homepage screenshot, while the gallery includes the supplied 35-second MP4 and four optimized WebP screenshots. Selecting another item unmounts the video so playback stops. Screenshot items include a full-size link; video playback is manual with native controls.
