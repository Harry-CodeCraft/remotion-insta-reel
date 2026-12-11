import { Composition, staticFile } from "remotion";
import { ALL_FORMATS, Input, UrlSource } from "mediabunny";
import {
  GlassmorphismReel,
  calculateGlassReelDuration,
} from "./compositions/GlassmorphismReel";
import { RoadmapOverlay } from "./compositions/RoadmapOverlay";
import { reelCards } from "./data/reelCards";
import { ReusableTemplateOverlay } from "./compositions/ReusableTemplateOverlay";
import { FDE2027Roadmap } from "./compositions/FDE2027Roadmap";
import { FDE_FPS, fdeRoadmapConfig } from "./data/fdeRoadmapConfig";

export const GlassmorphismReelComposition = () => {
  const cardsStartDelayInFrames = 300; // e.g. 150 for a 5-second delay at 30fps
  // const backgroundVideoDurationInFrames = 960; // ~32s at 30fps for reels/background.mp4; set to your background video's full length
  const cardsDurationInFrames = calculateGlassReelDuration(
    reelCards,
    12,
    cardsStartDelayInFrames,
  );

  return (
    <Composition
      id="GlassmorphismReel"
      component={GlassmorphismReel}
      durationInFrames={Math.max(
        cardsDurationInFrames,
        // backgroundVideoDurationInFrames,
      )}
      fps={30}
      width={1080}
      height={1920}
      defaultProps={{
        cards: reelCards,
        backgroundVideoSrc: "reels/IMG_5574.MOV",
        cardTopPercent: 24,
        cardMaxHeightPercent: 62,
        showProgress: true,
        cardsStartDelayInFrames,
      }}
    />
  );
};

export const AI30DayCodingRoadmapComposition = () => {
  return (
    <Composition
      id="AI30DayCodingRoadmap"
      component={RoadmapOverlay}
      durationInFrames={30 * 60}
      fps={30}
      width={1080}
      height={1920}
      defaultProps={{
        videoSrc: "reels/IMG_5574.MOV",
        videoDurationSeconds: 55.95733333333333,
        timings: {
          codeWithAiStartSeconds: 10,
          buildProjectsStartSeconds: 22,
          showcaseStartSeconds: 35,
          showcaseEndSeconds: 50,
        },
      }}
      calculateMetadata={({ props }) => {
        const videoDurationSeconds = props.videoDurationSeconds as number;
        if (
          !Number.isFinite(videoDurationSeconds) ||
          videoDurationSeconds <= 0
        ) {
          throw new Error("videoDurationSeconds must be a positive number.");
        }

        return {
          durationInFrames: Math.ceil(videoDurationSeconds * 30),
        };
      }}
    />
  );
};

export const ReusableTemplateOverlayComposition = () => {
  return (
    <Composition
      id="ReusableTemplateOverlay"
      component={ReusableTemplateOverlay}
      durationInFrames={30 * 60}
      fps={30}
      width={1080}
      height={1920}
      defaultProps={{
        videoSrc: "reels/fde-talking-head.mp4",
        templateId: "lower-third" as const,
        overlayStartFrame: 30,
        overlayDurationInFrames: 150,
        primaryText: "John Smith",
        secondaryText: "Senior Producer",
        accentColor: "#3b82f6",
      }}
    />
  );
};

export const FDE2027RoadmapComposition = () => {
  const defaultVideoSrc = "reels/1796981660696465.mp4";

  return (
    <Composition
      id="FDE2027Roadmap"
      component={FDE2027Roadmap}
      durationInFrames={Math.ceil(
        fdeRoadmapConfig.outro.endSeconds * FDE_FPS,
      )}
      fps={FDE_FPS}
      width={1080}
      height={1920}
      defaultProps={{
        videoSrc: defaultVideoSrc,
      }}
      calculateMetadata={async ({ props }) => {
        const propsWithVideoSrc = props as { videoSrc?: string };
        const videoSrc = propsWithVideoSrc.videoSrc ?? defaultVideoSrc;
        const input = new Input({
          formats: ALL_FORMATS,
          source: new UrlSource(staticFile(videoSrc)),
        });

        try {
          const videoTracks = await input.getVideoTracks();
          if (videoTracks.length === 0) {
            throw new Error("The selected source file contains no video track.");
          }

          const durationInSeconds =
            (await input.getDurationFromMetadata(videoTracks)) ??
            (await input.computeDuration(videoTracks));
          if (!Number.isFinite(durationInSeconds) || durationInSeconds <= 0) {
            throw new Error("The selected source video has an invalid duration.");
          }

          return {
            durationInFrames: Math.floor(durationInSeconds * FDE_FPS),
          };
        } finally {
          input.dispose();
        }
      }}
    />
  );
};
