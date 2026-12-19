import { Composition, staticFile } from "remotion";
import { ALL_FORMATS, Input, UrlSource } from "mediabunny";
import { RoadmapOverlay } from "./compositions/RoadmapOverlay";
import { TemplateOverlay } from "./compositions/TemplateOverlay";
import {
  templateOverlayConfig,
} from "./data/templateOverlayConfig";
import { getTemplateOverlayEndSeconds } from "./data/templateOverlayRuntime";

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

export const TemplateOverlayComposition = () => {
  const defaultVideoSrc = templateOverlayConfig.videoSrc;
  const compositionEndSeconds =
    getTemplateOverlayEndSeconds(templateOverlayConfig);

  return (
    <Composition
      id="TemplateOverlay"
      component={TemplateOverlay}
      durationInFrames={Math.ceil(
        compositionEndSeconds * templateOverlayConfig.fps,
      )}
      fps={templateOverlayConfig.fps}
      width={1080}
      height={1350}
      defaultProps={{
        videoSrc: defaultVideoSrc,
      }}
      calculateMetadata={async ({ props }) => {
        const propsWithVideoSrc = props as {
          videoSrc?: string;
          showVideoBackground?: boolean;
        };
        const videoSrc = propsWithVideoSrc.videoSrc ?? defaultVideoSrc;
        const input = new Input({
          formats: ALL_FORMATS,
          source: new UrlSource(staticFile(videoSrc)),
        });

        try {
          const videoTracks = await input.getVideoTracks();
          if (videoTracks.length === 0) {
            throw new Error(
              "The selected source file contains no video track.",
            );
          }

          const durationInSeconds =
            (await input.getDurationFromMetadata(videoTracks)) ??
            (await input.computeDuration(videoTracks));
          if (!Number.isFinite(durationInSeconds) || durationInSeconds <= 0) {
            throw new Error(
              "The selected source video has an invalid duration.",
            );
          }

          const sourceDurationInFrames = Math.floor(
            durationInSeconds * templateOverlayConfig.fps,
          );
          const durationInFrames =
            propsWithVideoSrc.showVideoBackground === false
              ? Math.max(
                  sourceDurationInFrames,
                  Math.ceil(
                    compositionEndSeconds * templateOverlayConfig.fps,
                  ),
                )
              : sourceDurationInFrames;

          return {
            durationInFrames,
          };
        } finally {
          input.dispose();
        }
      }}
    />
  );
};
