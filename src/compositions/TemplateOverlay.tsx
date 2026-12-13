import React from "react";
import {
  AbsoluteFill,
  OffthreadVideo,
  Sequence,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { ProgressTracker } from "../components/template-overlay/ProgressTracker";
import { hasRenderableContent } from "../components/template-overlay/ContentBlocks";
import {
  getSceneFadeOpacity,
  TemplateScene,
} from "../components/template-overlay/ui";
import { TemplateSceneAnimationProvider } from "../components/template-overlay/SceneAnimation";
import {
  templateOverlayConfig,
  type TemplateOverlayFrameScene,
} from "../data/templateOverlayConfig";
import { buildTemplateOverlayFrameScenes } from "../data/templateOverlayRuntime";

export type TemplateOverlayProps = {
  videoSrc?: string;
  showVideoBackground?: boolean;
  showProgressTracker?: boolean;
};

const TemplateSceneShell: React.FC<{
  scene: TemplateOverlayFrameScene;
  children: React.ReactNode;
}> = ({ scene, children }) => {
  const frame = useCurrentFrame();
  const fadeFrames = Math.min(
    templateOverlayConfig.fadeFrames,
    Math.floor(scene.duration / 4),
  );
  const animationWindow = Math.max(1, scene.duration - fadeFrames);
  const frameMultiplier = Math.max(
    1,
    scene.animationBudget / animationWindow,
  );
  const opacity = getSceneFadeOpacity(
    frame,
    scene.duration,
    templateOverlayConfig.fadeFrames,
  );

  return (
    <TemplateSceneAnimationProvider frameMultiplier={frameMultiplier}>
      <AbsoluteFill
        style={{
          opacity,
          pointerEvents: "none",
          fontFamily: templateOverlayConfig.fontFamily,
        }}
      >
        {children}
      </AbsoluteFill>
    </TemplateSceneAnimationProvider>
  );
};

export const TemplateOverlay: React.FC<TemplateOverlayProps> = ({
  videoSrc = templateOverlayConfig.videoSrc,
  showVideoBackground = true,
  showProgressTracker = true,
}) => {
  const { durationInFrames } = useVideoConfig();
  const frame = useCurrentFrame();
  const scenes = buildTemplateOverlayFrameScenes(
    templateOverlayConfig,
    durationInFrames,
  ).filter((scene) => (scene.blocks ?? []).some(hasRenderableContent));
  const steps = scenes.filter((scene) => scene.type === "step");
  const activeStepIndex = steps.findIndex(
    (scene) => frame >= scene.from && frame < scene.to,
  );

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
        <ProgressTracker
          activeIndex={activeStepIndex}
          steps={steps}
          config={templateOverlayConfig.tracker}
        />
      ) : null}

      {scenes.map((scene) => (
        <Sequence
          key={scene.id}
          from={scene.from}
          durationInFrames={scene.duration}
          premountFor={templateOverlayConfig.premountFrames}
        >
          <TemplateSceneShell scene={scene}>
            <TemplateScene
              scene={scene}
              fontFamily={templateOverlayConfig.fontFamily}
            />
          </TemplateSceneShell>
        </Sequence>
      ))}
    </AbsoluteFill>
  );
};
