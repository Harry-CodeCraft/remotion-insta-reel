import React from "react";
import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";

export const FDE_FONT =
  'Inter, "SF Pro Display", -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif';

const SceneFrameContext = React.createContext(1);

export const FDESceneAnimationProvider: React.FC<{
  frameMultiplier: number;
  children: React.ReactNode;
}> = ({ frameMultiplier, children }) => (
  <SceneFrameContext.Provider value={frameMultiplier}>
    {children}
  </SceneFrameContext.Provider>
);

export const useFDESceneFrame = () => {
  const frame = useCurrentFrame();
  const multiplier = React.useContext(SceneFrameContext);
  return frame * multiplier;
};

export const hasDisplayText = (value?: string) =>
  typeof value === "string" && value.trim().length > 0;

export const FDEGlassCard: React.FC<{
  children: React.ReactNode;
  style?: React.CSSProperties;
  delay?: number;
  accent?: "cyan" | "purple" | "green";
}> = ({ children, style, delay = 0, accent = "cyan" }) => {
  const frame = useFDESceneFrame();
  const { fps } = useVideoConfig();
  const progress = spring({
    frame: Math.max(0, frame - delay),
    fps,
    config: { damping: 17, stiffness: 115, mass: 0.78 },
  });
  const accentBorder =
    accent === "purple"
      ? "rgba(167,139,250,0.34)"
      : accent === "green"
        ? "rgba(134,239,172,0.32)"
        : "rgba(125,211,252,0.34)";

  return (
    <div
      style={{
        position: "absolute",
        boxSizing: "border-box",
        border: `1px solid ${accentBorder}`,
        borderRadius: 22,
        background:
          "linear-gradient(145deg, rgba(11,21,38,0.82), rgba(7,12,25,0.88))",
        boxShadow:
          "0 18px 44px rgba(2,6,23,0.28), inset 0 1px 0 rgba(255,255,255,0.09)",
        backdropFilter: "blur(18px) saturate(1.12)",
        WebkitBackdropFilter: "blur(18px) saturate(1.12)",
        color: "#f8fafc",
        opacity: progress,
        transform: `translateY(${interpolate(progress, [0, 1], [18, 0])}px) scale(${interpolate(progress, [0, 1], [0.98, 1])})`,
        ...style,
      }}
    >
      {children}
    </div>
  );
};

export const FDEStepHeader: React.FC<{
  step?: string;
  title?: string;
  accent?: string;
}> = ({ step, title, accent = "#67e8f9" }) => {
  const frame = useFDESceneFrame();
  const { fps } = useVideoConfig();
  const progress = spring({
    frame,
    fps,
    config: { damping: 18, stiffness: 105, mass: 0.8 },
  });

  if (!hasDisplayText(step) && !hasDisplayText(title)) return null;

  return (
    <div
      style={{
        position: "absolute",
        top: 330,
        left: 72,
        right: 72,
        display: "flex",
        alignItems: "center",
        gap: 16,
        opacity: progress,
        transform: `translateY(${interpolate(progress, [0, 1], [14, 0])}px)`,
        fontFamily: FDE_FONT,
      }}
    >
      {hasDisplayText(step) ? (
        <div
          style={{
            width: 56,
            height: 56,
            borderRadius: 17,
            display: "grid",
            placeItems: "center",
            flexShrink: 0,
            background: "linear-gradient(145deg,#0ea5e9,#6366f1)",
            boxShadow: "0 0 28px rgba(14,165,233,0.28)",
            fontSize: 21,
            fontWeight: 900,
          }}
        >
          {step}
        </div>
      ) : null}
      {hasDisplayText(title) ? (
        <div
          style={{
            minWidth: 0,
            fontSize: 34,
            lineHeight: 1,
            fontWeight: 850,
            letterSpacing: "-0.04em",
            color: "#f8fafc",
            borderBottom: `3px solid ${accent}`,
            paddingBottom: 10,
          }}
        >
          {title}
        </div>
      ) : null}
    </div>
  );
};

export const FDEConceptChip: React.FC<{
  label: string;
  delay?: number;
  accent?: "cyan" | "purple";
}> = ({ label, delay = 0, accent = "cyan" }) => {
  const frame = useFDESceneFrame();
  const { fps } = useVideoConfig();
  const progress = spring({
    frame: Math.max(0, frame - delay),
    fps,
    config: { damping: 15, stiffness: 145, mass: 0.65 },
  });
  const border =
    accent === "purple" ? "rgba(167,139,250,0.28)" : "rgba(125,211,252,0.28)";

  return (
    <div
      style={{
        minHeight: 44,
        boxSizing: "border-box",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        padding: "9px 14px",
        borderRadius: 12,
        border: `1px solid ${border}`,
        background:
          accent === "purple"
            ? "rgba(76,29,149,0.22)"
            : "rgba(14,116,144,0.18)",
        color: "#e2e8f0",
        fontFamily: FDE_FONT,
        fontSize: 16,
        fontWeight: 750,
        textAlign: "center",
        opacity: progress,
        transform: `translateY(${interpolate(progress, [0, 1], [8, 0])}px)`,
      }}
    >
      {label}
    </div>
  );
};

export const FDEProjectCard: React.FC<{
  index: number;
  title?: string;
  labels?: string[];
  delay: number;
}> = ({ index, title, labels = [], delay }) => {
  const visibleLabels = labels.filter(hasDisplayText);
  if (!hasDisplayText(title) && visibleLabels.length === 0) return null;

  return (
    <FDEGlassCard
      delay={delay}
      accent={index === 1 ? "purple" : "cyan"}
      style={{
        position: "relative",
        flex: "1 1 0",
        minWidth: 0,
        minHeight: 0,
        height: 0,
        padding: "12px 20px",
        fontFamily: FDE_FONT,
        display: "flex",
        alignItems: "center",
        gap: 16,
        background:
          "linear-gradient(145deg, rgba(11,21,38,0.82), rgba(7,12,25,0.88))",
      }}
    >
      {hasDisplayText(title) ? (
        <>
          <div
            style={{
              width: 50,
              height: 50,
              display: "grid",
              placeItems: "center",
              flexShrink: 0,
              borderRadius: 15,
              background:
                index === 1 ? "rgba(139,92,246,0.26)" : "rgba(14,165,233,0.22)",
              color: index === 1 ? "#ddd6fe" : "#bae6fd",
              fontSize: 20,
              fontWeight: 900,
            }}
          >
            0{index + 1}
          </div>
          <div
            style={{
              flex: "0 0 32%",
              fontSize: 24,
              lineHeight: 1.2,
              fontWeight: 850,
              letterSpacing: "-0.025em",
              textShadow: "0 1px 5px rgba(2,6,23,0.9)",
            }}
          >
            {title}
          </div>
        </>
      ) : null}
      {visibleLabels.length > 0 ? (
        <div
          style={{
            flex: 1,
            minWidth: 0,
            display: "grid",
            gridTemplateColumns: "repeat(2, minmax(0, 1fr))",
            alignContent: "center",
            gap: 7,
          }}
        >
          {visibleLabels.map((label) => (
            <span
              key={label}
              style={{
                boxSizing: "border-box",
                padding: "7px 9px",
                borderRadius: 10,
                background: "rgba(15,23,42,0.36)",
                border: "1px solid rgba(148,163,184,0.17)",
                color: "#cbd5e1",
                fontSize: 15,
                lineHeight: 1.15,
                fontWeight: 700,
                textAlign: "center",
              }}
            >
              {label}
            </span>
          ))}
        </div>
      ) : null}
    </FDEGlassCard>
  );
};
