import rawFDERoadmapConfig from "./fdeRoadmap.json";

type FDEBaseSceneConfig = {
  id: string;
  enabled: boolean;
  startSeconds: number;
  endSeconds: number;
  animationBudget: number;
};

export type FDEIntroSceneConfig = FDEBaseSceneConfig & {
  type: "intro";
  watermark?: string;
  topLine?: string;
  titleLine1?: string;
  titleLine2?: string;
  subtitle?: string;
  label?: string;
};

export type FDEChecklistSceneConfig = FDEBaseSceneConfig & {
  type: "step";
  layout: "checklist";
  stepNumber?: string;
  trackerLabel?: string;
  title?: string;
  topics?: string[];
};

export type FDEProjectSceneConfig = FDEBaseSceneConfig & {
  type: "step";
  layout: "projects";
  stepNumber?: string;
  trackerLabel?: string;
  title?: string;
  projects?: Array<{
    title?: string;
    labels?: string[];
  }>;
};

export type FDEOutroSceneConfig = FDEBaseSceneConfig & {
  type: "outro";
  advantageEyebrow?: string;
  advantageTitleLine1?: string;
  advantageTitleLine2?: string;
  concepts?: string[];
  sloganParts?: string[];
  ctaEyebrow?: string;
  ctaTitleLine1?: string;
  ctaTitleLine2?: string;
  ctaBody?: string;
  ctaButton?: string;
  ctaFooter?: string;
};

export type FDERoadmapSceneConfig =
  | FDEIntroSceneConfig
  | FDEChecklistSceneConfig
  | FDEProjectSceneConfig
  | FDEOutroSceneConfig;

export type FDERoadmapConfig = {
  fps: number;
  premountFrames: number;
  fadeFrames: number;
  tracker: {
    top: number;
    left: number;
    right: number;
  };
  scenes: FDERoadmapSceneConfig[];
};

export type FDEFrameScene = FDERoadmapSceneConfig & {
  from: number;
  to: number;
  duration: number;
};

const isRecord = (value: unknown): value is Record<string, unknown> =>
  typeof value === "object" && value !== null && !Array.isArray(value);

const isStringArray = (value: unknown): value is string[] =>
  Array.isArray(value) && value.every((item) => typeof item === "string");

const isOptionalString = (value: unknown) =>
  value === undefined || typeof value === "string";

const isOptionalStringArray = (value: unknown) =>
  value === undefined || isStringArray(value);

const isValidBaseScene = (scene: Record<string, unknown>) =>
  typeof scene.id === "string" &&
  typeof scene.enabled === "boolean" &&
  typeof scene.startSeconds === "number" &&
  Number.isFinite(scene.startSeconds) &&
  typeof scene.endSeconds === "number" &&
  Number.isFinite(scene.endSeconds) &&
  typeof scene.animationBudget === "number" &&
  Number.isFinite(scene.animationBudget) &&
  scene.animationBudget > 0;

const isValidProjectList = (value: unknown) =>
  Array.isArray(value) &&
  value.every(
    (project) =>
      isRecord(project) &&
      isOptionalString(project.title) &&
      isOptionalStringArray(project.labels),
  );

const isOptionalProjectList = (value: unknown) =>
  value === undefined || isValidProjectList(value);

const isValidTracker = (value: unknown): value is FDERoadmapConfig["tracker"] =>
  isRecord(value) &&
  ["top", "left", "right"].every(
    (key) => typeof value[key] === "number" && Number.isFinite(value[key]),
  );

function assertFDERoadmapConfig(
  value: unknown,
): asserts value is FDERoadmapConfig {
  if (
    !isRecord(value) ||
    typeof value.fps !== "number" ||
    !Number.isFinite(value.fps) ||
    value.fps <= 0 ||
    typeof value.premountFrames !== "number" ||
    !Number.isFinite(value.premountFrames) ||
    value.premountFrames < 0 ||
    typeof value.fadeFrames !== "number" ||
    !Number.isFinite(value.fadeFrames) ||
    value.fadeFrames < 0 ||
    !isValidTracker(value.tracker) ||
    !Array.isArray(value.scenes)
  ) {
    throw new Error("FDE roadmap JSON has an invalid configuration shape.");
  }

  for (const scene of value.scenes) {
    if (!isRecord(scene) || !isValidBaseScene(scene)) {
      throw new Error(
        "Every FDE scene needs valid id, timing, and animation fields.",
      );
    }

    if (
      scene.type === "intro" &&
      [
        "watermark",
        "topLine",
        "titleLine1",
        "titleLine2",
        "subtitle",
        "label",
      ].every((key) => isOptionalString(scene[key]))
    ) {
      continue;
    }

    if (
      scene.type === "step" &&
      isOptionalString(scene.stepNumber) &&
      isOptionalString(scene.trackerLabel) &&
      isOptionalString(scene.title) &&
      ((scene.layout === "checklist" && isOptionalStringArray(scene.topics)) ||
        (scene.layout === "projects" && isOptionalProjectList(scene.projects)))
    ) {
      continue;
    }

    if (
      scene.type === "outro" &&
      [
        "advantageEyebrow",
        "advantageTitleLine1",
        "advantageTitleLine2",
        "ctaEyebrow",
        "ctaTitleLine1",
        "ctaTitleLine2",
        "ctaBody",
        "ctaButton",
        "ctaFooter",
      ].every((key) => isOptionalString(scene[key])) &&
      isOptionalStringArray(scene.concepts) &&
      isOptionalStringArray(scene.sloganParts)
    ) {
      continue;
    }

    throw new Error(`FDE scene "${scene.id}" has invalid content fields.`);
  }
}

const config: unknown = rawFDERoadmapConfig;
assertFDERoadmapConfig(config);
export const fdeRoadmapConfig: FDERoadmapConfig = config;

export const getFDECompositionEndSeconds = (config: FDERoadmapConfig) => {
  const activeScenes = config.scenes.filter((scene) => scene.enabled);
  const lastScene = activeScenes[activeScenes.length - 1];
  if (!lastScene) {
    throw new Error("FDE roadmap JSON must enable at least one scene.");
  }
  return lastScene.endSeconds;
};

export const buildFDEFrameScenes = (
  config: FDERoadmapConfig,
  durationInFrames: number,
): FDEFrameScene[] => {
  const scenes = config.scenes.filter((scene) => scene.enabled);
  const ids = new Set<string>();

  scenes.forEach((scene, index) => {
    const from = Math.round(scene.startSeconds * config.fps);
    const to = Math.round(scene.endSeconds * config.fps);

    if (ids.has(scene.id)) {
      throw new Error(`FDE scene id "${scene.id}" must be unique.`);
    }
    ids.add(scene.id);

    if (scene.startSeconds < 0 || to <= from) {
      throw new Error(
        `FDE ${scene.id} must have a positive, non-negative timing.`,
      );
    }
    if (index > 0) {
      const previousScene = scenes[index - 1];
      const previousEnd = Math.round(previousScene.endSeconds * config.fps);
      if (from !== previousEnd) {
        throw new Error(
          `FDE timing mismatch: ${scene.id} starts at ${scene.startSeconds.toFixed(2)}s, but ${previousScene.id} ends at ${previousScene.endSeconds.toFixed(2)}s. Set these boundary times to the same value.`,
        );
      }
    }
  });

  if (!Number.isFinite(durationInFrames) || durationInFrames <= 0) {
    throw new Error("FDE source video duration must be positive.");
  }

  return scenes.flatMap((scene) => {
    const from = Math.round(scene.startSeconds * config.fps);
    if (from >= durationInFrames) return [];

    const configuredEnd = Math.round(scene.endSeconds * config.fps);
    const to = Math.min(configuredEnd, durationInFrames);
    return [{ ...scene, from, to, duration: to - from }];
  });
};
