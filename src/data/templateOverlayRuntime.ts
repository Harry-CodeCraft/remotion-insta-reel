import type {
  TemplateOverlayConfig,
  TemplateOverlayFrameScene,
} from "./templateOverlayConfig";

export const getTemplateOverlayEndSeconds = (
  config: TemplateOverlayConfig,
) => {
  const endSeconds = config.scenes
    .filter((scene) => scene.enabled)
    .reduce((end, scene) => Math.max(end, scene.endSeconds), 0);

  if (endSeconds <= 0) {
    throw new Error("Template overlay must enable at least one scene.");
  }

  return endSeconds;
};

export const buildTemplateOverlayFrameScenes = (
  config: TemplateOverlayConfig,
  durationInFrames: number,
): TemplateOverlayFrameScene[] => {
  if (!Number.isFinite(durationInFrames) || durationInFrames <= 0) {
    throw new Error("Template overlay video duration must be positive.");
  }

  const scenes = config.scenes.filter((scene) => scene.enabled);
  const ids = new Set<string>();

  for (const scene of scenes) {
    if (ids.has(scene.id)) {
      throw new Error(`Template overlay scene id "${scene.id}" must be unique.`);
    }
    ids.add(scene.id);
  }

  return scenes.flatMap((scene) => {
    const from = Math.round(scene.startSeconds * config.fps);
    if (from >= durationInFrames) return [];

    const configuredEnd = Math.round(scene.endSeconds * config.fps);
    const to = Math.min(configuredEnd, durationInFrames);
    if (to <= from) {
      throw new Error(
        `Template overlay scene "${scene.id}" is shorter than one frame.`,
      );
    }
    return [{ ...scene, from, to, duration: to - from }];
  });
};
