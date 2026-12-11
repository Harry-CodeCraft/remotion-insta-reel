import React from "react";
import {
  AbsoluteFill,
  interpolate,
  OffthreadVideo,
  Sequence,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { AICodingPanel, PythonCodeEditor } from "../components/roadmap/coding";
import {
  ArchitectureDiagram,
  GitHubRepositoryCard,
  ProjectCards,
} from "../components/roadmap/projects";
import {
  DeploymentWorkflow,
  GitHubProfileCard,
} from "../components/roadmap/showcase";
import { RoadmapOutro } from "../components/roadmap/RoadmapOutro";
import {
  SceneAnimationProvider,
  ProgressTracker,
  StepHeader,
  type ProgressStep,
} from "../components/roadmap/ui";

const SCENE_ANIMATION_BUDGETS = [200, 160, 370, 275];

export type RoadmapTimings = {
  codeWithAiStartSeconds: number;
  buildProjectsStartSeconds: number;
  showcaseStartSeconds: number;
  showcaseEndSeconds?: number;
};

export type RoadmapOverlayProps = {
  videoSrc: string;
  videoDurationSeconds: number;
  timings?: RoadmapTimings;
};

const defaultTimings: RoadmapTimings = {
  codeWithAiStartSeconds: 10,
  buildProjectsStartSeconds: 22,
  showcaseStartSeconds: 40,
};

const sceneDetails = [
  { step: "01", label: "01 LEARN", title: "LEARN PYTHON", days: "DAYS 1–7" },
  { step: "02", label: "02 CODE", title: "CODE WITH AI", days: "DAYS 8–14" },
  {
    step: "03",
    label: "03 BUILD",
    title: "BUILD PROJECTS",
    days: "DAYS 15–23",
  },
  {
    step: "04",
    label: "04 SHOWCASE",
    title: "SHOWCASE YOUR WORK",
    days: "DAYS 24–30",
  },
];

const validateTimings = (
  timings: RoadmapTimings,
  durationInFrames: number,
  fps: number,
) => {
  const endFrame =
    timings.showcaseEndSeconds === undefined
      ? durationInFrames
      : Math.round(timings.showcaseEndSeconds * fps);
  const starts = [
    5,
    timings.codeWithAiStartSeconds,
    timings.buildProjectsStartSeconds,
    timings.showcaseStartSeconds,
  ].map((seconds) => Math.round(seconds * fps));

  if (
    starts.some((start, index) => {
      return (
        !Number.isFinite(start) ||
        start < 0 ||
        start >= endFrame ||
        (index > 0 && start <= starts[index - 1])
      );
    })
  ) {
    throw new Error(
      "Roadmap scene start times must increase and occur before the overlay end time.",
    );
  }

  if (
    !Number.isFinite(endFrame) ||
    endFrame <= starts[starts.length - 1] ||
    endFrame > durationInFrames
  ) {
    throw new Error(
      "showcaseEndSeconds must be after the fourth scene starts and no later than the source video's end.",
    );
  }

  return starts.map((from, index) => ({
    from,
    to: starts[index + 1] ?? endFrame,
    duration: (starts[index + 1] ?? endFrame) - from,
  }));
};

const SceneShell: React.FC<{
  children: React.ReactNode;
  duration: number;
}> = ({ children, duration }) => {
  const frame = useCurrentFrame();
  const fadeFrames = Math.min(14, Math.floor(duration / 4));
  const fadeIn = interpolate(frame, [0, fadeFrames], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const fadeOut = interpolate(
    frame,
    [duration - fadeFrames, duration],
    [1, 0],
    {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    },
  );

  return (
    <AbsoluteFill
      style={{
        opacity: Math.min(fadeIn, fadeOut),
        pointerEvents: "none",
        fontFamily:
          'Inter, "SF Pro Display", -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif',
      }}
    >
      {children}
    </AbsoluteFill>
  );
};

const SceneContent: React.FC<{
  index: number;
  duration: number;
}> = ({ index, duration }) => {
  const details = sceneDetails[index];
  const fadeFrames = Math.min(14, Math.floor(duration / 4));
  const animationWindow = Math.max(1, duration - fadeFrames);
  const frameMultiplier = Math.max(
    1,
    SCENE_ANIMATION_BUDGETS[index] / animationWindow,
  );
  const scenes = [
    <PythonCodeEditor />,
    <AICodingPanel />,
    <>
      <ProjectCards />
      <ArchitectureDiagram />
      <GitHubRepositoryCard />
    </>,
    <>
      <GitHubProfileCard />
      <DeploymentWorkflow />
    </>,
  ];

  return (
    <SceneAnimationProvider frameMultiplier={frameMultiplier}>
      <SceneShell duration={duration}>
        <StepHeader
          step={details.step}
          title={details.title}
          days={details.days}
        />
        {scenes[index]}
      </SceneShell>
    </SceneAnimationProvider>
  );
};

export const RoadmapOverlay: React.FC<RoadmapOverlayProps> = ({
  videoSrc,
  timings = defaultTimings,
}) => {
  const { durationInFrames, fps } = useVideoConfig();
  const frame = useCurrentFrame();
  const scenes = validateTimings(timings, durationInFrames, fps);
  const progressSteps: ProgressStep[] = scenes.map((scene, index) => ({
    label: sceneDetails[index].label,
    from: scene.from,
    to: scene.to,
  }));
  const overlaysEndFrame = scenes[scenes.length - 1].to;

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
      {frame < overlaysEndFrame ? (
        <AbsoluteFill
          style={{
            transform: "translateY(300px) scale(0.9)",
            transformOrigin: "top center",
          }}
        >
          <ProgressTracker steps={progressSteps} />
          <AbsoluteFill style={{ transform: "translateY(50px)" }}>
            {scenes.map((scene, index) => (
              <Sequence
                key={sceneDetails[index].step}
                from={scene.from}
                durationInFrames={scene.duration}
                premountFor={20}
              >
                <SceneContent index={index} duration={scene.duration} />
              </Sequence>
            ))}
          </AbsoluteFill>
        </AbsoluteFill>
      ) : null}
      {overlaysEndFrame < durationInFrames ? (
        <Sequence
          from={overlaysEndFrame}
          durationInFrames={durationInFrames - overlaysEndFrame}
          premountFor={12}
        >
          <RoadmapOutro />
        </Sequence>
      ) : null}
    </AbsoluteFill>
  );
};
