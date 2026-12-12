import React from "react";
import { interpolate, spring, useVideoConfig } from "remotion";
import type { FDEIntroSceneConfig } from "../../data/fdeRoadmapConfig";
import { FDE_FONT, FDEGlassCard, hasDisplayText, useFDESceneFrame } from "./ui";

export const FDEIntro: React.FC<
  Pick<
    FDEIntroSceneConfig,
    "watermark" | "topLine" | "titleLine1" | "titleLine2" | "subtitle" | "label"
  >
> = ({ watermark, topLine, titleLine1, titleLine2, subtitle, label }) => {
  const frame = useFDESceneFrame();
  const { fps } = useVideoConfig();
  const hasTitle = hasDisplayText(titleLine1) || hasDisplayText(titleLine2);
  const hasBottomText = hasDisplayText(subtitle) || hasDisplayText(label);
  const hasAnyText =
    hasDisplayText(watermark) ||
    hasDisplayText(topLine) ||
    hasTitle ||
    hasBottomText;
  const title = spring({
    frame: Math.max(0, frame - 10),
    fps,
    config: { damping: 18, stiffness: 105, mass: 0.8 },
  });
  const roadmap = spring({
    frame: Math.max(0, frame - 28),
    fps,
    config: { damping: 16, stiffness: 120 },
  });
  const labelOpacity = interpolate(frame, [55, 72], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const sweep = interpolate(frame, [0, 52], [-280, 1080], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  if (!hasAnyText) return null;

  return (
    <div
      style={{
        position: "absolute",
        inset: 0,
        display: "grid",
        placeItems: "center",
        fontFamily: FDE_FONT,
      }}
    >
      <div
        style={{
          position: "absolute",
          left: sweep,
          top: 300,
          width: 180,
          height: 1000,
          transform: "rotate(12deg)",
          background:
            "linear-gradient(90deg, transparent, rgba(103,232,249,0.11), transparent)",
          filter: "blur(12px)",
        }}
      />
      <FDEGlassCard
        accent="cyan"
        style={{
          position: "relative",
          left: "auto",
          top: "auto",
          width: 936,
          height: 450,
          padding: "58px 56px",
          textAlign: "left",
          overflow: "hidden",
        }}
      >
        {hasDisplayText(watermark) ? (
          <div
            style={{
              position: "absolute",
              right: 35,
              top: 30,
              color: "rgba(125,211,252,0.12)",
              fontSize: 150,
              lineHeight: 0.8,
              fontWeight: 900,
            }}
          >
            {watermark}
          </div>
        ) : null}
        <div
          style={{
            width: 68,
            height: 4,
            borderRadius: 999,
            background: "linear-gradient(90deg,#22d3ee,#6366f1)",
            marginBottom: 28,
            opacity: title,
          }}
        />
        {hasDisplayText(topLine) ? (
          <span style={{ fontSize: 32 }}>{topLine}</span>
        ) : null}
        {hasTitle ? (
          <div
            style={{
              color: "#f8fafc",
              fontSize: 58,
              lineHeight: 0.98,
              fontWeight: 900,
              letterSpacing: "-0.055em",
              maxWidth: 760,
              opacity: title,
              transform: `translateY(${interpolate(title, [0, 1], [20, 0])}px)`,
            }}
          >
            {hasDisplayText(titleLine1) ? titleLine1 : null}
            {hasDisplayText(titleLine1) && hasDisplayText(titleLine2) ? (
              <br />
            ) : null}
            {hasDisplayText(titleLine2) ? (
              <span
                style={{ color: "#67e8f9", fontSize: 88, letterSpacing: 10 }}
              >
                {titleLine2}
              </span>
            ) : null}
          </div>
        ) : null}
        {hasBottomText ? (
          <div
            style={{
              marginTop: 28,
              display: "flex",
              alignItems: "center",
              flexDirection: "column",
              gap: 16,
              opacity: roadmap,
              transform: `translateX(${interpolate(roadmap, [0, 1], [-18, 0])}px)`,
            }}
          >
            {hasDisplayText(subtitle) ? (
              <span
                style={{
                  color: "#fff01e",
                  fontSize: 28,
                  fontWeight: 500,
                  letterSpacing: "0.04em",
                  alignSelf: "flex-start",
                  textAlign: "left",
                }}
              >
                {subtitle}
              </span>
            ) : null}
            {hasDisplayText(label) ? (
              <div
                style={{
                  padding: "8px 12px",
                  borderRadius: 999,
                  border: "1px solid rgba(125,211,252,0.28)",
                  color: "#bae6fd",
                  fontSize: 14,
                  fontWeight: 800,
                  letterSpacing: "0.12em",
                  opacity: labelOpacity,
                }}
              >
                {label}
              </div>
            ) : null}
          </div>
        ) : null}
      </FDEGlassCard>
    </div>
  );
};
