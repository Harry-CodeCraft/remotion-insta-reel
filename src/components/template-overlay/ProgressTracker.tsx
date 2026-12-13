import React from "react";
import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import type {
  TemplateOverlayFrameScene,
  TemplateOverlayTrackerConfig,
} from "../../data/templateOverlayConfig";

export const ProgressTracker: React.FC<{
  activeIndex: number;
  steps: TemplateOverlayFrameScene[];
  config?: TemplateOverlayTrackerConfig;
}> = ({ activeIndex, steps, config }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const activeStep = steps[activeIndex];
  if (!activeStep || config?.enabled === false) return null;

  const labelFontSize = Math.max(10, Math.min(16, 80 / steps.length));

  return (
    <div
      style={{
        position: "absolute",
        zIndex: 20,
        top: config?.top ?? 255,
        left: config?.left ?? 72,
        right: config?.right ?? 72,
        display: "grid",
        gridTemplateColumns: `repeat(${steps.length}, minmax(0, 1fr))`,
        gap: config?.gap ?? 8,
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
                height: config?.height ?? 5,
                borderRadius: 999,
                overflow: "hidden",
                background: config?.inactiveColor ?? "rgba(148,163,184,0.18)",
                border: active
                  ? `1px solid ${config?.activeBorderColor ?? "rgba(125,211,252,0.26)"}`
                  : "1px solid transparent",
              }}
            >
              <div
                style={{
                  width: `${fill * 100}%`,
                  height: "100%",
                  borderRadius: 999,
                  background: complete
                    ? (config?.completedColor ??
                      "rgba(125,211,252,0.48)")
                    : (config?.activeColor ??
                      "linear-gradient(90deg,#22d3ee,#6366f1)"),
                  boxShadow: active
                    ? (config?.activeBoxShadow ?? "0 0 12px rgba(34,211,238,0.55)")
                    : "none",
                }}
              />
            </div>
            {step.trackerLabel?.trim() ? (
              <div
                style={{
                  marginTop: 7,
                  color: active
                    ? (config?.activeLabelColor ?? "#e0f2fe")
                    : complete
                      ? (config?.completedLabelColor ?? "#94a3b8")
                      : (config?.labelColor ?? "rgba(148,163,184,0.68)"),
                  fontSize: labelFontSize,
                  lineHeight: 1.2,
                  fontWeight: active ? 850 : 700,
                  letterSpacing: "0.03em",
                  whiteSpace: "normal",
                }}
              >
                {step.trackerLabel}
              </div>
            ) : null}
          </div>
        );
      })}
    </div>
  );
};
