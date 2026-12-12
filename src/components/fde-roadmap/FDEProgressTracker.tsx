import React from "react";
import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { fdeRoadmapConfig } from "../../data/fdeRoadmapConfig";
import { FDE_FONT, hasDisplayText } from "./ui";

export type FDETrackerStep = {
  id: string;
  label?: string;
  from: number;
  to: number;
};

export const FDEProgressTracker: React.FC<{
  activeIndex: number;
  steps: FDETrackerStep[];
}> = ({ activeIndex, steps }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const activeStep = steps[activeIndex];
  if (!activeStep) return null;
  const labelFontSize = Math.max(10, Math.min(16, 80 / steps.length));

  return (
    <div
      style={{
        position: "absolute",
        zIndex: 20,
        top: fdeRoadmapConfig.tracker.top,
        left: fdeRoadmapConfig.tracker.left,
        right: fdeRoadmapConfig.tracker.right,
        display: "grid",
        gridTemplateColumns: `repeat(${steps.length}, minmax(0, 1fr))`,
        gap: 8,
        fontFamily: FDE_FONT,
        pointerEvents: "none",
      }}
    >
      {steps.map((step, index) => {
        const complete = index < activeIndex;
        const active = index === activeIndex;
        const entrance = spring({
          frame: frame - index * 4,
          fps,
          config: { damping: 18, stiffness: 130 },
        });
        const fill = complete
          ? 1
          : active
            ? interpolate(
                frame - activeStep.from,
                [0, activeStep.to - activeStep.from],
                [0.15, 1],
                {
                  extrapolateLeft: "clamp",
                  extrapolateRight: "clamp",
                },
              )
            : 0;

        return (
          <div
            key={step.id}
            style={{
              minWidth: 0,
              opacity: interpolate(entrance, [0, 1], [0.3, 1]),
              transform: `translateY(${interpolate(entrance, [0, 1], [8, 0])}px)`,
            }}
          >
            <div
              style={{
                height: 5,
                borderRadius: 999,
                overflow: "hidden",
                background: "rgba(148,163,184,0.18)",
                border: active
                  ? "1px solid rgba(125,211,252,0.26)"
                  : "1px solid transparent",
              }}
            >
              <div
                style={{
                  width: `${fill * 100}%`,
                  height: "100%",
                  borderRadius: 999,
                  background: complete
                    ? "rgba(125,211,252,0.48)"
                    : "linear-gradient(90deg,#22d3ee,#6366f1)",
                  boxShadow: active ? "0 0 12px rgba(34,211,238,0.55)" : "none",
                }}
              />
            </div>
            {hasDisplayText(step.label) ? (
              <div
                style={{
                  marginTop: 7,
                  color: active
                    ? "#e0f2fe"
                    : complete
                      ? "#94a3b8"
                      : "rgba(148,163,184,0.68)",
                  fontSize: labelFontSize,
                  lineHeight: 1.2,
                  fontWeight: active ? 850 : 700,
                  letterSpacing: "0.03em",
                  whiteSpace: "normal",
                }}
              >
                {step.label}
              </div>
            ) : null}
          </div>
        );
      })}
    </div>
  );
};
