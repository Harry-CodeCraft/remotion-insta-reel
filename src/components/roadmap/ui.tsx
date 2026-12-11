import React from "react";
import {
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";

export const ROADMAP_FONT =
  'Inter, "SF Pro Display", -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif';

const SceneFrameMultiplierContext = React.createContext(1);

export const SceneAnimationProvider: React.FC<{
  frameMultiplier: number;
  children: React.ReactNode;
}> = ({ frameMultiplier, children }) => (
  <SceneFrameMultiplierContext.Provider value={frameMultiplier}>
    {children}
  </SceneFrameMultiplierContext.Provider>
);

export const useSceneFrame = () => {
  const frame = useCurrentFrame();
  const frameMultiplier = React.useContext(SceneFrameMultiplierContext);

  return frame * frameMultiplier;
};

export const GlassCard: React.FC<{
  children: React.ReactNode;
  style?: React.CSSProperties;
  delay?: number;
}> = ({ children, style, delay = 0 }) => {
  const frame = useSceneFrame();
  const { fps } = useVideoConfig();
  const progress = spring({
    frame: Math.max(0, frame - delay),
    fps,
    config: { damping: 16, stiffness: 120, mass: 0.8 },
  });
  const opacity = interpolate(progress, [0, 1], [0, 1]);

  return (
    <div
      style={{
        position: "absolute",
        boxSizing: "border-box",
        border: "1px solid rgba(226, 232, 240, 0.23)",
        borderRadius: 22,
        background:
          "linear-gradient(145deg, rgba(13, 20, 34, 0.72), rgba(7, 12, 22, 0.78))",
        boxShadow:
          "0 16px 42px rgba(2, 6, 23, 0.2), inset 0 1px 0 rgba(255,255,255,0.1)",
        backdropFilter: "blur(16px) saturate(1.15)",
        WebkitBackdropFilter: "blur(16px) saturate(1.15)",
        color: "#f8fafc",
        opacity,
        transform: `translateY(${interpolate(progress, [0, 1], [18, 0])}px) scale(${interpolate(progress, [0, 1], [0.97, 1])})`,
        ...style,
      }}
    >
      {children}
    </div>
  );
};

export const StepHeader: React.FC<{
  step: string;
  title: string;
  days: string;
}> = ({ step, title, days }) => {
  const frame = useSceneFrame();
  const { fps } = useVideoConfig();
  const progress = spring({
    frame,
    fps,
    config: { damping: 18, stiffness: 105 },
  });

  return (
    <div
      style={{
        position: "absolute",
        top: 82,
        left: 72,
        right: 72,
        display: "flex",
        alignItems: "center",
        gap: 20,
        fontFamily: ROADMAP_FONT,
        opacity: progress,
        transform: `translateY(${interpolate(progress, [0, 1], [16, 0])}px)`,
        color: "#f8fafc",
      }}
    >
      <div
        style={{
          width: 58,
          height: 58,
          display: "grid",
          placeItems: "center",
          borderRadius: 18,
          background: "linear-gradient(140deg, #2563eb, #7c3aed)",
          boxShadow: "0 0 30px rgba(59,130,246,0.3)",
          fontSize: 23,
          fontWeight: 800,
          flexShrink: 0,
        }}
      >
        {step}
      </div>
      <div style={{ minWidth: 0, flex: 1 }}>
        <div
          style={{
            fontSize: 14,
            lineHeight: 1,
            fontWeight: 750,
            letterSpacing: "0.19em",
            color: "#93c5fd",
            marginBottom: 8,
          }}
        >
          STEP {step}
        </div>
        <div
          style={{
            fontSize: 36,
            lineHeight: 1.02,
            fontWeight: 800,
            letterSpacing: "-0.045em",
            whiteSpace: "nowrap",
          }}
        >
          {title}
        </div>
      </div>
      <div
        style={{
          padding: "11px 16px",
          borderRadius: 999,
          border: "1px solid rgba(191,219,254,0.26)",
          background: "rgba(30,64,175,0.34)",
          color: "#dbeafe",
          fontSize: 16,
          fontWeight: 700,
          whiteSpace: "nowrap",
        }}
      >
        {days}
      </div>
    </div>
  );
};

export type ProgressStep = {
  label: string;
  from: number;
  to: number;
};

export const ProgressTracker: React.FC<{ steps: ProgressStep[] }> = ({
  steps,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  return (
    <div
      style={{
        position: "absolute",
        zIndex: 10,
        top: 28,
        left: 72,
        right: 72,
        display: "flex",
        gap: 9,
        fontFamily: ROADMAP_FONT,
        pointerEvents: "none",
      }}
    >
      {steps.map((step) => {
        const active = frame >= step.from && frame < step.to;
        const complete = frame >= step.to;
        const localFrame = Math.max(0, frame - step.from);
        const activeProgress =
          active || complete
            ? spring({
                frame: localFrame,
                fps,
                config: { damping: 18, stiffness: 120 },
              })
            : 0;
        const fill = complete
          ? 1
          : active
            ? interpolate(
                frame,
                [step.from, step.to],
                [0, 1],
                { extrapolateLeft: "clamp", extrapolateRight: "clamp" },
              )
            : 0;

        return (
          <div
            key={step.label}
            style={{
              flex: 1,
              minWidth: 0,
              color: active ? "#f8fafc" : "rgba(226,232,240,0.66)",
              fontSize: 13,
              fontWeight: 750,
              letterSpacing: "0.045em",
              textShadow: active ? "0 1px 8px rgba(0,0,0,0.65)" : undefined,
            }}
          >
            <div style={{ display: "flex", justifyContent: "space-between" }}>
              <span>{step.label}</span>
            </div>
            <div
              style={{
                height: 4,
                marginTop: 7,
                borderRadius: 999,
                overflow: "hidden",
                background: "rgba(226,232,240,0.25)",
              }}
            >
              <div
                style={{
                  width: `${Math.min(1, fill * Math.max(0.7, activeProgress)) * 100}%`,
                  height: "100%",
                  borderRadius: 999,
                  background: active
                    ? "linear-gradient(90deg, #60a5fa, #a78bfa)"
                    : "rgba(147,197,253,0.85)",
                  boxShadow: active ? "0 0 12px rgba(96,165,250,0.75)" : "none",
                }}
              />
            </div>
          </div>
        );
      })}
    </div>
  );
};

export const ConceptChip: React.FC<{
  label: string;
  delay?: number;
  accent?: string;
}> = ({ label, delay = 0, accent = "#93c5fd" }) => {
  const frame = useSceneFrame();
  const { fps } = useVideoConfig();
  const progress = spring({
    frame: Math.max(0, frame - delay),
    fps,
    config: { damping: 16, stiffness: 140 },
  });

  return (
    <div
      style={{
        padding: "10px 15px",
        borderRadius: 999,
        border: "1px solid rgba(203,213,225,0.22)",
        background: "rgba(15,23,42,0.78)",
        color: "#e2e8f0",
        fontFamily: ROADMAP_FONT,
        fontSize: 17,
        fontWeight: 650,
        whiteSpace: "nowrap",
        opacity: progress,
        transform: `translateY(${interpolate(progress, [0, 1], [8, 0])}px)`,
      }}
    >
      <span style={{ color: accent, marginRight: 7 }}>•</span>
      {label}
    </div>
  );
};
