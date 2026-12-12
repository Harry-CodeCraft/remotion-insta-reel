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
import { FDEBulletChecklist } from "../components/fde-roadmap/FDEBulletChecklist";
import { FDEIntro } from "../components/fde-roadmap/FDEIntro";
import { FDEOutro } from "../components/fde-roadmap/FDEOutro";
import { FDEProgressTracker } from "../components/fde-roadmap/FDEProgressTracker";
import { FDEProjectStep } from "../components/fde-roadmap/FDEProjectStep";
import {
  FDESceneAnimationProvider,
  FDE_FONT,
} from "../components/fde-roadmap/ui";
import {
  buildFDEFrameScenes,
  fdeRoadmapConfig,
  type FDEFrameScene,
} from "../data/fdeRoadmapConfig";

export type FDE2027RoadmapProps = {
  videoSrc?: string;
  showVideoBackground?: boolean;
  showProgressTracker?: boolean;
};

const getSceneContent = (scene: FDEFrameScene, animationFrames: number) => {
  if (scene.type === "intro") {
    return (
      <FDEIntro
        watermark={scene.watermark}
        topLine={scene.topLine}
        titleLine1={scene.titleLine1}
        titleLine2={scene.titleLine2}
        subtitle={scene.subtitle}
        label={scene.label}
      />
    );
  }

  if (scene.type === "step" && scene.layout === "checklist") {
    return (
      <FDEBulletChecklist
        step={scene.stepNumber}
        title={scene.title}
        topics={scene.topics}
      />
    );
  }

  if (scene.type === "step" && scene.layout === "projects") {
    return (
      <FDEProjectStep
        stepNumber={scene.stepNumber}
        title={scene.title}
        projects={scene.projects}
      />
    );
  }

  if (scene.type === "outro") {
    return (
      <FDEOutro
        advantageEyebrow={scene.advantageEyebrow}
        advantageTitleLine1={scene.advantageTitleLine1}
        advantageTitleLine2={scene.advantageTitleLine2}
        concepts={scene.concepts}
        sloganParts={scene.sloganParts}
        ctaEyebrow={scene.ctaEyebrow}
        ctaTitleLine1={scene.ctaTitleLine1}
        ctaTitleLine2={scene.ctaTitleLine2}
        ctaBody={scene.ctaBody}
        ctaButton={scene.ctaButton}
        ctaFooter={scene.ctaFooter}
        animationFrames={animationFrames}
      />
    );
  }

  throw new Error("Unsupported FDE scene type in the roadmap JSON.");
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
  const animationWindow = Math.max(1, scene.duration - fadeFrames);
  const frameMultiplier = Math.max(1, scene.animationBudget / animationWindow);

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
  videoSrc = "reels/fde.MP4",
  showVideoBackground = true,
  showProgressTracker = true,
}) => {
  const { durationInFrames } = useVideoConfig();
  const frame = useCurrentFrame();
  const scenes = buildFDEFrameScenes(fdeRoadmapConfig, durationInFrames);
  const steps = scenes.filter((scene) => scene.type === "step");
  const activeStepIndex = steps.findIndex(
    (scene) => frame >= scene.from && frame < scene.to,
  );
  const progressSteps = steps.map((scene) => ({
    id: scene.id,
    label: scene.trackerLabel,
    from: scene.from,
    to: scene.to,
  }));

  return (
    <AbsoluteFill style={{ backgroundColor: "transparent" }}>
      {showVideoBackground ? (
        <OffthreadVideo
          src={staticFile(videoSrc)}
          audioStreamIndex={0}
          muted={false}
          pauseWhenBuffering
          style={{ width: "100%", height: "100%", objectFit: "cover" }}
          volume={1}
        />
      ) : null}

      {showProgressTracker && activeStepIndex >= 0 ? (
        <FDEProgressTracker
          activeIndex={activeStepIndex}
          steps={progressSteps}
        />
      ) : null}

      {scenes.map((scene) => {
        const fadeFrames = Math.min(
          fdeRoadmapConfig.fadeFrames,
          Math.floor(scene.duration / 4),
        );
        const animationFrames = Math.max(
          scene.animationBudget,
          scene.duration - fadeFrames,
        );

        return (
          <Sequence
            key={scene.id}
            from={scene.from}
            durationInFrames={scene.duration}
            premountFor={fdeRoadmapConfig.premountFrames}
          >
            <FDESceneShell scene={scene}>
              {getSceneContent(scene, animationFrames)}
            </FDESceneShell>
          </Sequence>
        );
      })}
    </AbsoluteFill>
  );
};
