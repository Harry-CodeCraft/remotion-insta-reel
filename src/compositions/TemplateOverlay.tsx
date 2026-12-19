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
  animateOverlays?: boolean;
  sceneIds?: string[];
};

const TemplateSceneShell: React.FC<{
  scene: TemplateOverlayFrameScene;
  animateOverlays: boolean;
  children: React.ReactNode;
}> = ({ scene, animateOverlays, children }) => {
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
  const opacity = animateOverlays
    ? getSceneFadeOpacity(
        frame,
        scene.duration,
        templateOverlayConfig.fadeFrames,
      )
    : 1;

  return (
    <TemplateSceneAnimationProvider
      frameMultiplier={frameMultiplier}
      animate={animateOverlays}
    >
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
  animateOverlays = true,
  sceneIds,
}) => {
  const { durationInFrames } = useVideoConfig();
  const frame = useCurrentFrame();
  const scenes = buildTemplateOverlayFrameScenes(
    templateOverlayConfig,
    durationInFrames,
  ).filter(
    (scene) =>
      (!sceneIds || sceneIds.includes(scene.id)) &&
      (scene.blocks ?? []).some(hasRenderableContent),
  );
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
          <TemplateSceneShell
            scene={scene}
            animateOverlays={animateOverlays}
          >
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
