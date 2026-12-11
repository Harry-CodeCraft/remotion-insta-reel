import React from "react";
import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { FDE_FONT, FDEGlassCard } from "./ui";

const concepts = [
  "COMMUNICATION",
  "CUSTOMER DISCOVERY",
  "PROBLEM SOLVING",
  "PRODUCTION OWNERSHIP",
];

export const FDEOutro: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const firstCardOpacity = interpolate(frame, [160, 188], [1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const ctaCardOpacity = interpolate(frame, [150, 180], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const ctaProgress = spring({
    frame: Math.max(0, frame - 155),
    fps,
    config: { damping: 15, stiffness: 105, mass: 0.75 },
  });

  return (
    <div style={{ position: "absolute", inset: 0, fontFamily: FDE_FONT }}>
      <div
        style={{
          position: "absolute",
          inset: 0,
          display: "grid",
          placeItems: "center",
          opacity: firstCardOpacity,
        }}
      >
        <FDEGlassCard
          accent="cyan"
          style={{
            position: "relative",
            left: "auto",
            top: "auto",
            width: 936,
            minHeight: 470,
            padding: "38px 42px",
          }}
        >
          <div
            style={{
              color: "#67e8f9",
              fontSize: 16,
              fontWeight: 850,
              letterSpacing: "0.18em",
            }}
          >
            THE FDE ADVANTAGE
          </div>
          <div
            style={{
              marginTop: 14,
              color: "#f8fafc",
              fontSize: 35,
              lineHeight: 1.12,
              fontWeight: 900,
              letterSpacing: "-0.04em",
            }}
          >
            Great FDEs don&apos;t just ship code.
            <br />
            <span style={{ color: "#a5f3fc" }}>
              They solve what matters.
            </span>
          </div>
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(2, minmax(0, 1fr))",
              columnGap: 28,
              rowGap: 2,
              marginTop: 25,
            }}
          >
            {concepts.map((concept, index) => {
              const progress = spring({
                frame: frame - 18 - index * 9,
                fps,
                config: { damping: 16, stiffness: 125 },
              });
              return (
                <div
                  key={concept}
                  style={{
                    minHeight: 48,
                    display: "flex",
                    alignItems: "center",
                    gap: 12,
                    borderBottom:
                      index < concepts.length - 2
                        ? "1px solid rgba(148,163,184,0.14)"
                        : undefined,
                    color: "#e2e8f0",
                    fontSize: 16,
                    fontWeight: 800,
                    letterSpacing: "0.035em",
                    opacity: progress,
                    transform: `translateY(${interpolate(progress, [0, 1], [8, 0])}px)`,
                  }}
                >
                  <span
                    style={{
                      width: 8,
                      height: 8,
                      flexShrink: 0,
                      borderRadius: "50%",
                      background: index % 2 ? "#a78bfa" : "#67e8f9",
                      boxShadow: "0 0 12px rgba(103,232,249,0.55)",
                    }}
                  />
                  {concept}
                </div>
              );
            })}
          </div>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              gap: 17,
              marginTop: 30,
              color: "#f8fafc",
              fontSize: 34,
              lineHeight: 1,
              fontWeight: 950,
              letterSpacing: "0.015em",
              opacity: interpolate(frame, [70, 95], [0, 1], {
                extrapolateLeft: "clamp",
                extrapolateRight: "clamp",
              }),
            }}
          >
            <span style={{ color: "#67e8f9" }}>BUILD.</span>
            <span style={{ color: "#a78bfa" }}>DEPLOY.</span>
            <span>SOLVE.</span>
          </div>
        </FDEGlassCard>
      </div>

      <div
        style={{
          position: "absolute",
          inset: 0,
          display: "grid",
          placeItems: "center",
          opacity: ctaCardOpacity,
          transform: `translateY(${interpolate(ctaProgress, [0, 1], [16, 0])}px)`,
        }}
      >
        <FDEGlassCard
          accent="purple"
          style={{
            position: "relative",
            left: "auto",
            top: "auto",
            width: 936,
            minHeight: 390,
            padding: "46px 54px",
            textAlign: "center",
            borderColor: "rgba(167,139,250,0.42)",
            background:
              "linear-gradient(145deg, rgba(20,18,42,0.88), rgba(7,12,25,0.9))",
            boxShadow:
              "0 22px 54px rgba(2,6,23,0.36), 0 0 44px rgba(139,92,246,0.14), inset 0 1px 0 rgba(255,255,255,0.1)",
          }}
        >
          <div
            style={{
              color: "#c4b5fd",
              fontSize: 15,
              fontWeight: 850,
              letterSpacing: "0.2em",
            }}
          >
            YOUR NEXT MOVE
          </div>
          <div
            style={{
              marginTop: 18,
              color: "#f8fafc",
              fontSize: 39,
              lineHeight: 1.12,
              fontWeight: 900,
              letterSpacing: "-0.045em",
            }}
          >
            Want the complete
            <br />
            <span style={{ color: "#a5f3fc" }}>FDE roadmap?</span>
          </div>
          <div
            style={{
              maxWidth: 690,
              margin: "20px auto 0",
              color: "#cbd5e1",
              fontSize: 21,
              lineHeight: 1.45,
              fontWeight: 550,
            }}
          >
            Comment below and get the full roadmap sent directly to your DM.
          </div>
          <div
            style={{
              width: "fit-content",
              margin: "27px auto 0",
              padding: "14px 28px",
              borderRadius: 16,
              border: "1px solid rgba(103,232,249,0.42)",
              background:
                "linear-gradient(100deg,rgba(8,145,178,0.3),rgba(109,40,217,0.28))",
              boxShadow: "0 0 28px rgba(34,211,238,0.16)",
              color: "#f8fafc",
              fontSize: 24,
              fontWeight: 900,
              letterSpacing: "0.08em",
              opacity: ctaProgress,
              transform: `scale(${interpolate(ctaProgress, [0, 1], [0.96, 1])})`,
            }}
          >
            COMMENT &quot;FDE&quot;
          </div>
          <div
            style={{
              marginTop: 18,
              color: "#94a3b8",
              fontSize: 14,
              fontWeight: 650,
              letterSpacing: "0.04em",
              opacity: ctaProgress,
            }}
          >
            BUILD YOUR FUTURE IN THE FIELD.
          </div>
        </FDEGlassCard>
      </div>
    </div>
  );
};
