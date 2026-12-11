import { Composition } from "remotion";
import {
  GlassmorphismReel,
  calculateGlassReelDuration,
} from "./compositions/GlassmorphismReel";
import { RoadmapOverlay } from "./compositions/RoadmapOverlay";
import { reelCards } from "./data/reelCards";
import { ReusableTemplateOverlay } from "./compositions/ReusableTemplateOverlay";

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
        if (
          !Number.isFinite(props.videoDurationSeconds) ||
          props.videoDurationSeconds <= 0
        ) {
          throw new Error("videoDurationSeconds must be a positive number.");
        }

        return {
          durationInFrames: Math.ceil(props.videoDurationSeconds * 30),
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
