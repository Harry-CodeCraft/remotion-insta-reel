# Glassmorphism Reel (Remotion)

Reusable Remotion template for an Instagram-style 9:16 reel with animated frosted-glass cards over a full-screen background video.

## Setup

```console
npm i
```

Add your background video at `public/reels/background.mp4` (or update `backgroundVideoSrc` in [src/Composition.tsx](src/Composition.tsx)). Large media files are git-ignored by default.

## Preview

```console
npm run dev
```

Opens Remotion Studio with the `GlassmorphismReel` composition.

The `AI30DayCodingRoadmap` composition uses `public/reels/IMG_5574.MOV` as its
full-length video and audio base, with transparent animated overlays. Change
`videoSrc`, `videoDurationSeconds`, and the scene start/end times in
[src/Composition.tsx](src/Composition.tsx) to use another recording or adjust
the four sections. After `showcaseEndSeconds`, the roadmap overlays are replaced
by the separate CTA outro while the source video continues.
Scene animations automatically speed up when needed to finish within their
configured time windows.

## Render

```console
npx remotion render src/index.ts GlassmorphismReel out/glassmorphism-reel.mp4 --codec=h264 --overwrite
```

Render the coding-roadmap overlay:

```console
npx remotion render src/index.ts AI30DayCodingRoadmap out/coding-roadmap-final.mp4 --codec=h264 --overwrite
```

Render the FDE roadmap:

```console
npm run render:fde
```

For `FDE2027Roadmap`, the source video is selected in
[src/Composition.tsx](src/Composition.tsx). Its duration is read from the
selected video's metadata automatically; you do not need to set
`videoDurationSeconds`. Edit phase boundaries in
[src/data/fdeRoadmapConfig.ts](src/data/fdeRoadmapConfig.ts). Any scenes that
extend beyond the source video are clipped at its end.

## Customize

- **Cards/content/timing:** edit [src/data/reelCards.ts](src/data/reelCards.ts). Each card supports `duration` (frames @ 30fps), optional `startFrame`/`startSec`, `overlapAfter`, and `excludeFromProgress`.
- **Composition settings:** edit [src/Composition.tsx](src/Composition.tsx) for `cardsStartDelayInFrames`, `backgroundVideoDurationInFrames`, `backgroundVideoSrc`, card position/size, and progress visibility.
- **Glass UI:** see [src/components/glass/](src/components/glass/) and [src/compositions/GlassmorphismReel.tsx](src/compositions/GlassmorphismReel.tsx).

## Reusable video + template overlays

Use the `ReusableTemplateOverlay` composition in Remotion Studio:

1. Put a new MP4/MOV file under `public/reels/`.
2. Set `videoSrc` to `reels/filename.mp4`.
3. Select `templateId`: `lower-third`, `animated-text`, `typewriter-subtitle`,
   `chapter-title`, `quote-card`, `subscribe-reminder`, `notification-pop`,
   or `end-card`.
4. Set `overlayStartFrame`, `overlayDurationInFrames`, `primaryText`,
   `secondaryText`, and `accentColor`.

The composition and registry are in
[src/compositions/ReusableTemplateOverlay.tsx](src/compositions/ReusableTemplateOverlay.tsx)
and [src/templates/reusableTemplates.ts](src/templates/reusableTemplates.ts).

### Template review

Keep the reusable overlay set above. The remaining files under
`src/components/templates/` are mainly standalone demos, charts, transitions,
or decorative effects. Some use fixed text, external image URLs,
browser-only CSS animations, or Next.js-specific APIs, so convert those
templates to deterministic Remotion props and frame calculations before using
them in production. Remove duplicate logo reveal variants and chart/effect
variants unless they are part of a planned visual style.

## Quality check

```console
npm run lint
```
