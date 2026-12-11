import React from "react";
import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { GlassCard, ROADMAP_FONT } from "./ui";

export const RoadmapOutro: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const badgeProgress = spring({
    frame: Math.max(0, frame - 12),
    fps,
    config: { damping: 12, stiffness: 150 },
  });
  const messageOpacity = interpolate(frame, [14, 30], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <GlassCard
      style={{
        left: 72,
        top: 740,
        width: 936,
        minHeight: 250,
        padding: "32px 38px",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        gap: 17,
        textAlign: "center",
        fontFamily: ROADMAP_FONT,
        borderColor: "rgba(134,239,172,0.38)",
        boxShadow:
          "0 16px 42px rgba(2, 6, 23, 0.24), 0 0 40px rgba(34,197,94,0.12), inset 0 1px 0 rgba(255,255,255,0.1)",
      }}
    >
      <div
        style={{
          color: "#86efac",
          fontSize: 14,
          fontWeight: 850,
          letterSpacing: "0.2em",
        }}
      >
        YOUR NEXT STEP
      </div>
      <div
        style={{
          color: "#f8fafc",
          fontSize: 29,
          lineHeight: 1.2,
          fontWeight: 850,
          letterSpacing: "-0.025em",
        }}
      >
        SAVE THIS ROADMAP&nbsp; OR COMMENT{" "}
        <span
          style={{
            display: "inline-block",
            padding: "5px 13px",
            border: "1px solid rgba(134,239,172,0.42)",
            borderRadius: 12,
            background: "rgba(22,101,52,0.36)",
            color: "#bbf7d0",
            transform: `scale(${interpolate(badgeProgress, [0, 1], [0.7, 1])})`,
          }}
        >
          “AI”
        </span>
      </div>
      <div
        style={{
          maxWidth: 760,
          color: "#cbd5e1",
          fontSize: 26,
          lineHeight: 1.4,
          fontWeight: 550,
          opacity: messageOpacity,
          transform: `translateY(${interpolate(messageOpacity, [0, 1], [8, 0])}px)`,
        }}
      >
        I will send you the full roadmap directly into your DM!
      </div>
      <div
        style={{
          maxWidth: 760,
          color: "#cbd5e1",
          fontSize: 22,
          lineHeight: 1.4,
          fontWeight: 550,
          opacity: messageOpacity,
          transform: `translateY(${interpolate(messageOpacity, [0, 1], [8, 0])}px)`,
        }}
      >
        Follow @HARRYCODECRAFT for more such content.
      </div>
    </GlassCard>
  );
};
