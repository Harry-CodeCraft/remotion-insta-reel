import React from "react";
import { interpolate, spring, useVideoConfig } from "remotion";
import type { FDEOutroSceneConfig } from "../../data/fdeRoadmapConfig";
import { FDE_FONT, FDEGlassCard, hasDisplayText, useFDESceneFrame } from "./ui";

type FDEOutroProps = Pick<
  FDEOutroSceneConfig,
  | "advantageEyebrow"
  | "advantageTitleLine1"
  | "advantageTitleLine2"
  | "concepts"
  | "sloganParts"
  | "ctaEyebrow"
  | "ctaTitleLine1"
  | "ctaTitleLine2"
  | "ctaBody"
  | "ctaButton"
  | "ctaFooter"
> & { animationFrames: number };

export const FDEOutro: React.FC<FDEOutroProps> = ({
  advantageEyebrow,
  advantageTitleLine1,
  advantageTitleLine2,
  concepts,
  sloganParts,
  ctaEyebrow,
  ctaTitleLine1,
  ctaTitleLine2,
  ctaBody,
  ctaButton,
  ctaFooter,
  animationFrames,
}) => {
  const frame = useFDESceneFrame();
  const { fps } = useVideoConfig();
  const visibleConcepts = (concepts ?? []).filter(hasDisplayText);
  const visibleSloganParts = (sloganParts ?? []).filter(hasDisplayText);
  const hasAdvantageContent =
    hasDisplayText(advantageEyebrow) ||
    hasDisplayText(advantageTitleLine1) ||
    hasDisplayText(advantageTitleLine2) ||
    visibleConcepts.length > 0 ||
    visibleSloganParts.length > 0;
  const hasCtaContent =
    hasDisplayText(ctaEyebrow) ||
    hasDisplayText(ctaTitleLine1) ||
    hasDisplayText(ctaTitleLine2) ||
    hasDisplayText(ctaBody) ||
    hasDisplayText(ctaButton) ||
    hasDisplayText(ctaFooter);

  const titleProgress = spring({
    frame: Math.max(0, frame - animationFrames * 0.04),
    fps,
    config: { damping: 17, stiffness: 120 },
  });
  const sloganProgress = spring({
    frame: Math.max(0, frame - animationFrames * 0.3),
    fps,
    config: { damping: 16, stiffness: 125 },
  });
  const ctaProgress = spring({
    frame: Math.max(0, frame - animationFrames * 0.45),
    fps,
    config: { damping: 15, stiffness: 105, mass: 0.75 },
  });
  if (!hasAdvantageContent && !hasCtaContent) return null;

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
      <FDEGlassCard
        accent="cyan"
        style={{
          position: "relative",
          left: "auto",
          top: "auto",
          width: 936,
          minHeight: 0,
          padding: "38px 46px",
          textAlign: "center",
        }}
      >
        {hasDisplayText(advantageEyebrow) ? (
          <div
            style={{
              color: "#67e8f9",
              fontSize: 15,
              fontWeight: 850,
              letterSpacing: "0.18em",
              opacity: titleProgress,
            }}
          >
            {advantageEyebrow}
          </div>
        ) : null}
        {hasDisplayText(advantageTitleLine1) ||
        hasDisplayText(advantageTitleLine2) ? (
          <div
            style={{
              marginTop: 10,
              color: "#f8fafc",
              fontSize: 35,
              lineHeight: 1.12,
              fontWeight: 900,
              letterSpacing: "-0.04em",
              opacity: titleProgress,
              transform: `translateY(${interpolate(titleProgress, [0, 1], [10, 0])}px)`,
            }}
          >
            {hasDisplayText(advantageTitleLine1) ? advantageTitleLine1 : null}
            {hasDisplayText(advantageTitleLine1) &&
            hasDisplayText(advantageTitleLine2) ? (
              <br />
            ) : null}
            {hasDisplayText(advantageTitleLine2) ? (
              <span style={{ color: "#a5f3fc" }}>{advantageTitleLine2}</span>
            ) : null}
          </div>
        ) : null}

        {visibleConcepts.length > 0 ? (
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(2, minmax(0, 1fr))",
              columnGap: 28,
              rowGap: 0,
              marginTop: 18,
              textAlign: "left",
            }}
          >
            {visibleConcepts.map((concept, index) => {
              const progress = spring({
                frame: Math.max(
                  0,
                  frame - animationFrames * (0.12 + index * 0.025),
                ),
                fps,
                config: { damping: 16, stiffness: 125 },
              });
              return (
                <div
                  key={`${concept}-${index}`}
                  style={{
                    minHeight: 44,
                    display: "flex",
                    alignItems: "center",
                    gap: 12,
                    borderBottom:
                      index < visibleConcepts.length - 2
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
        ) : null}

        {visibleSloganParts.length > 0 ? (
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              gap: 17,
              marginTop: 18,
              color: "#f8fafc",
              fontSize: 30,
              lineHeight: 1,
              fontWeight: 950,
              letterSpacing: "0.015em",
              opacity: sloganProgress,
            }}
          >
            {visibleSloganParts.map((part, index) => (
              <span
                key={`${part}-${index}`}
                style={{
                  color:
                    index === 0
                      ? "#67e8f9"
                      : index === 1
                        ? "#a78bfa"
                        : "#f8fafc",
                }}
              >
                {part}
              </span>
            ))}
          </div>
        ) : null}

        {hasAdvantageContent && hasCtaContent ? (
          <div
            style={{
              height: 1,
              margin: "20px 0 18px",
              background: "rgba(125,211,252,0.2)",
            }}
          />
        ) : null}

        {hasDisplayText(ctaEyebrow) ? (
          <div
            style={{
              marginTop: hasAdvantageContent ? 0 : 10,
              color: "#c4b5fd",
              fontSize: 14,
              fontWeight: 850,
              letterSpacing: "0.2em",
              opacity: ctaProgress,
            }}
          >
            {ctaEyebrow}
          </div>
        ) : null}
        {hasDisplayText(ctaTitleLine1) || hasDisplayText(ctaTitleLine2) ? (
          <div
            style={{
              marginTop: 10,
              color: "#f8fafc",
              fontSize: 36,
              lineHeight: 1.12,
              fontWeight: 900,
              letterSpacing: "-0.045em",
              opacity: ctaProgress,
            }}
          >
            {hasDisplayText(ctaTitleLine1) ? ctaTitleLine1 : null}
            {hasDisplayText(ctaTitleLine1) && hasDisplayText(ctaTitleLine2) ? (
              <br />
            ) : null}
            {hasDisplayText(ctaTitleLine2) ? (
              <span style={{ color: "#a5f3fc" }}>{ctaTitleLine2}</span>
            ) : null}
          </div>
        ) : null}
        {hasDisplayText(ctaBody) ? (
          <div
            style={{
              maxWidth: 690,
              margin: "12px auto 0",
              color: "#cbd5e1",
              fontSize: 19,
              lineHeight: 1.4,
              fontWeight: 550,
              opacity: ctaProgress,
            }}
          >
            {ctaBody}
          </div>
        ) : null}
        {hasDisplayText(ctaButton) ? (
          <div
            style={{
              width: "fit-content",
              margin: "18px auto 0",
              padding: "12px 26px",
              borderRadius: 16,
              border: "1px solid rgba(103,232,249,0.42)",
              background:
                "linear-gradient(100deg,rgba(8,145,178,0.3),rgba(109,40,217,0.28))",
              boxShadow: "0 0 28px rgba(34,211,238,0.16)",
              color: "#f8fafc",
              fontSize: 23,
              fontWeight: 900,
              letterSpacing: "0.08em",
              opacity: ctaProgress,
              transform: `scale(${interpolate(ctaProgress, [0, 1], [0.96, 1])})`,
            }}
          >
            {ctaButton}
          </div>
        ) : null}
        {hasDisplayText(ctaFooter) ? (
          <div
            style={{
              marginTop: 12,
              color: "#94a3b8",
              fontSize: 13,
              fontWeight: 650,
              letterSpacing: "0.04em",
              opacity: ctaProgress,
            }}
          >
            {ctaFooter}
          </div>
        ) : null}
      </FDEGlassCard>
    </div>
  );
};
