export const FDE_FPS = 30;

export type FDESceneTiming = {
  startSeconds: number;
  endSeconds: number;
};

export type FDERoadmapConfig = {
  fps: number;
  premountFrames: number;
  fadeFrames: number;
  chipStaggerFrames: number;
  tracker: {
    top: number;
    left: number;
    right: number;
  };
  animationBudgets: {
    intro: number;
    step1: number;
    step2: number;
    step3: number;
    step4: number;
    step5: number;
    outro: number;
  };
  intro: FDESceneTiming;
  step1: FDESceneTiming;
  step2: FDESceneTiming;
  step3: FDESceneTiming;
  step4: FDESceneTiming;
  step5: FDESceneTiming;
  outro: FDESceneTiming;
};

export const fdeRoadmapConfig: FDERoadmapConfig = {
  fps: FDE_FPS,
  premountFrames: 20,
  fadeFrames: 12,
  chipStaggerFrames: 7,
  tracker: {
    top: 255,
    left: 72,
    right: 72,
  },
  animationBudgets: {
    intro: 120,
    step1: 220,
    step2: 220,
    step3: 220,
    step4: 270,
    step5: 270,
    outro: 150,
  },
  intro: { startSeconds: 0, endSeconds: 5 },
  step1: { startSeconds: 5, endSeconds: 8 },
  step2: { startSeconds: 8, endSeconds: 12 },
  step3: { startSeconds: 12, endSeconds: 17 },
  step4: { startSeconds: 17, endSeconds: 24 },
  step5: { startSeconds: 24, endSeconds: 30 },
  outro: { startSeconds: 30, endSeconds: 45 },
};

export type FDESceneKey =
  | "intro"
  | "step1"
  | "step2"
  | "step3"
  | "step4"
  | "step5"
  | "outro";

export type FDEFrameScene = {
  key: FDESceneKey;
  from: number;
  to: number;
  duration: number;
};

export const buildFDEFrameScenes = (
  config: FDERoadmapConfig,
  durationInFrames: number,
) => {
  const keys: FDESceneKey[] = [
    "intro",
    "step1",
    "step2",
    "step3",
    "step4",
    "step5",
    "outro",
  ];

  const scenes = keys.map((key) => {
    const timing = config[key];
    return {
      key,
      from: Math.round(timing.startSeconds * config.fps),
      to: Math.round(timing.endSeconds * config.fps),
    };
  });

  scenes.forEach((scene, index) => {
    if (!Number.isFinite(scene.from) || !Number.isFinite(scene.to)) {
      throw new Error(`FDE ${scene.key} timing must contain finite numbers.`);
    }
    if (scene.from < 0) {
      throw new Error(`FDE ${scene.key} start cannot be negative.`);
    }
    if (scene.to <= scene.from) {
      throw new Error(`FDE ${scene.key} must have a positive duration.`);
    }
    if (index > 0 && scene.from !== scenes[index - 1].to) {
      const previousScene = scenes[index - 1];
      throw new Error(
        `FDE timing mismatch: ${scene.key} starts at ${(
          scene.from / config.fps
        ).toFixed(2)}s, but ${previousScene.key} ends at ${(
          previousScene.to / config.fps
        ).toFixed(2)}s. Set these boundary times to the same value.`,
      );
    }
  });

  if (!Number.isFinite(durationInFrames) || durationInFrames <= 0) {
    throw new Error("FDE source video duration must be positive.");
  }

  return scenes.flatMap((scene) => {
    if (scene.from >= durationInFrames) return [];

    const to = Math.min(scene.to, durationInFrames);
    return [{ ...scene, to, duration: to - scene.from }];
  });
};
