import React from "react";
import {
  AbsoluteFill,
  OffthreadVideo,
  Sequence,
  interpolate,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { FDEIntro } from "../components/fde-roadmap/FDEIntro";
import { FDEOutro } from "../components/fde-roadmap/FDEOutro";
import { FDEProgressTracker } from "../components/fde-roadmap/FDEProgressTracker";
import { FDEStep1 } from "../components/fde-roadmap/FDEStep1";
import { FDEStep2 } from "../components/fde-roadmap/FDEStep2";
import { FDEStep3 } from "../components/fde-roadmap/FDEStep3";
import { FDEStep4 } from "../components/fde-roadmap/FDEStep4";
import { FDEStep5 } from "../components/fde-roadmap/FDEStep5";
import {
  FDESceneAnimationProvider,
  FDE_FONT,
} from "../components/fde-roadmap/ui";
import {
  buildFDEFrameScenes,
  fdeRoadmapConfig,
  type FDEFrameScene,
  type FDESceneKey,
} from "../data/fdeRoadmapConfig";

export type FDE2027RoadmapProps = {
  videoSrc?: string;
};

const sceneComponents: Record<
  Exclude<FDESceneKey, "intro" | "outro">,
  React.ComponentType
> = {
  step1: FDEStep1,
  step2: FDEStep2,
  step3: FDEStep3,
  step4: FDEStep4,
  step5: FDEStep5,
};

const FDESceneShell: React.FC<{
  scene: FDEFrameScene;
  children: React.ReactNode;
}> = ({ scene, children }) => {
  const frame = useCurrentFrame();
  const fadeFrames = Math.min(
    fdeRoadmapConfig.fadeFrames,
    Math.floor(scene.duration / 4),
  );
  const fadeIn = interpolate(frame, [0, fadeFrames], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const fadeOut = interpolate(
    frame,
    [scene.duration - fadeFrames, scene.duration],
    [1, 0],
    {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    },
  );
  const budget =
    fdeRoadmapConfig.animationBudgets[
      scene.key as keyof typeof fdeRoadmapConfig.animationBudgets
    ];
  const animationWindow = Math.max(1, scene.duration - fadeFrames);
  const frameMultiplier = Math.max(1, budget / animationWindow);

  return (
    <FDESceneAnimationProvider frameMultiplier={frameMultiplier}>
      <AbsoluteFill
        style={{
          opacity: Math.min(fadeIn, fadeOut),
          pointerEvents: "none",
          fontFamily: FDE_FONT,
        }}
      >
        {children}
      </AbsoluteFill>
    </FDESceneAnimationProvider>
  );
};

export const FDE2027Roadmap: React.FC<FDE2027RoadmapProps> = ({
  videoSrc = "reels/1796981660696465.mp4",
}) => {
  const { durationInFrames } = useVideoConfig();
  const frame = useCurrentFrame();
  const scenes = buildFDEFrameScenes(fdeRoadmapConfig, durationInFrames);
  const intro = scenes.find((scene) => scene.key === "intro");
  const steps = scenes.filter((scene) =>
    ["step1", "step2", "step3", "step4", "step5"].includes(scene.key),
  );
  const outro = scenes.find((scene) => scene.key === "outro");

  const activeStepIndex = steps.findIndex(
    (scene) => frame >= scene.from && frame < scene.to,
  );

  return (
    <AbsoluteFill style={{ backgroundColor: "transparent" }}>
      <OffthreadVideo
        src={staticFile(videoSrc)}
        audioStreamIndex={0}
        muted={false}
        pauseWhenBuffering
        style={{ width: "100%", height: "100%", objectFit: "cover" }}
        volume={1}
      />

      {activeStepIndex >= 0 ? (
        <FDEProgressTracker activeIndex={activeStepIndex} />
      ) : null}

      {intro ? (
        <Sequence
          from={intro.from}
          durationInFrames={intro.duration}
          premountFor={fdeRoadmapConfig.premountFrames}
        >
          <FDESceneShell scene={intro}>
            <FDEIntro />
          </FDESceneShell>
        </Sequence>
      ) : null}

      {steps.map((scene) => {
        const Component =
          sceneComponents[scene.key as Exclude<FDESceneKey, "intro" | "outro">];
        return (
          <Sequence
            key={scene.key}
            from={scene.from}
            durationInFrames={scene.duration}
            premountFor={fdeRoadmapConfig.premountFrames}
          >
            <FDESceneShell scene={scene}>
              <Component />
            </FDESceneShell>
          </Sequence>
        );
      })}

      {outro ? (
        <Sequence
          from={outro.from}
          durationInFrames={outro.duration}
          premountFor={fdeRoadmapConfig.premountFrames}
        >
          <FDESceneShell scene={outro}>
            <FDEOutro />
          </FDESceneShell>
        </Sequence>
      ) : null}
    </AbsoluteFill>
  );
};
