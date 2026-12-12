# Remotion Video Compositions

## Setup

```console
npm i
```

## Preview

```console
npm run dev
```

Remotion Studio contains the `FDE2027Roadmap` and `AI30DayCodingRoadmap`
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

Export transparent PNGs of each enabled intro and step scene (without the
source video or progress tracker):

```console
npm run render:fde-scenes
```

The PNGs are written to `out/fde-scenes/` using each scene's JSON `id`.

For `FDE2027Roadmap`, the source video is selected in
[src/Composition.tsx](src/Composition.tsx). Its duration is read from the
selected video's metadata automatically; you do not need to set
`videoDurationSeconds`. Configure FDE scenes, their text, enabled state, start
and end times, and animation budgets in
[src/data/fdeRoadmap.json](src/data/fdeRoadmap.json). Add, remove, or disable
scene entries there. To add a step, copy a `"type": "step"` entry and set its
`layout` to `"checklist"` or `"projects"`; its title, tracker label, and topics
or projects are read from the JSON. Set `enabled` to include or omit intro,
steps, or outro. Keep enabled scenes contiguous by setting each scene's
`startSeconds` to the previous enabled scene's `endSeconds`. Scenes extending
beyond the source are clipped at its end. The current short-video config ends
the five steps at 6.8 seconds. Text properties and topic/project arrays are
optional; omitted or empty text is not rendered, and a scene with no text is
hidden.

## Quality check

```console
npm run lint
```
