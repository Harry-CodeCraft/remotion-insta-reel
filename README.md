# Remotion Video Compositions

## Setup

```console
npm i
```

## Preview

```console
npm run dev
```

Remotion Studio contains the `TemplateOverlay` and `AI30DayCodingRoadmap`
compositions.

The `AI30DayCodingRoadmap` composition uses a source video with transparent
animated overlays. Adjust its video, duration, and scene timings in
[src/Composition.tsx](src/Composition.tsx).

## Render

Render the coding-roadmap overlay:

```console
npx remotion render src/index.ts AI30DayCodingRoadmap out/coding-roadmap-final.mp4 --codec=h264 --overwrite
```

Render the FDE roadmap:

```console
npm run render:fde
```

Render the generic template composition:

```console
npm run render:template-overlay
```

`TemplateOverlay` uses Instagram portrait feed-post dimensions (1080 × 1350,
4:5). The coding-roadmap composition keeps its separate 1080 × 1920 canvas.

Export configured intro, step, and outro scenes without the source video or
progress tracker:

```console
npm run render:template-scenes
```

Set `sceneExport.format` in
`src/data/templateOverlayConfig.ts` to `"gif"`, `"mp4"`, or `"png"` (default).
GIF and MP4 exports can also set `scale`, `everyNthFrame`, and `animateOverlays`.
`animateOverlays` defaults to `false` for scene exports, keeping text and layout
still while video blocks continue playing.
Set `sceneExport.sceneIds` to limit exports to specific enabled scene IDs;
omit it to export every enabled scene.

Files are written to `out/template-scenes/`, named from each scene's configured
`id` with the selected extension. With `format: "mp4"`, this creates a separate
H.264 MP4 for each selected scene rather than combining the scenes into one file.

The template's current FDE-roadmap content is configured in the typed
[src/data/templateOverlayConfig.ts](src/data/templateOverlayConfig.ts) object.
Add, remove, or disable scenes there. Each scene's `type`, timing, ID, and
ordered `blocks` come from this object. The exported TypeScript types provide
editor suggestions for each block type and its allowed fields. Blocks can be
headings, subheadings, paragraphs, images, bullets, chips, dividers, or nested
groups; their order in `blocks` is their render order. Use each block's `style`
object and the scene's `style` object to set CSS styles. Omit a block or its
content to hide it. Local image paths are relative to `public/`.

For example, block order controls hierarchy:

```ts
blocks: [
  { type: "image", src: "images/diagram.png" },
  { type: "heading", text: "Build with AI" },
  { type: "paragraph", text: "Turn ideas into working products." },
  { type: "chips", items: ["RAG", "Agents", "MCP"] },
],
```

The source video's duration is read from its metadata automatically. Scenes
that extend beyond the video are clipped at its end. `render:fde` and
`render:fde-scenes` remain available as aliases for the current FDE preset.

## Quality check

```console
npm run lint
```
