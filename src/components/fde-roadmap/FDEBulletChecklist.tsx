import React from "react";
import { interpolate, spring, useVideoConfig } from "remotion";
import { FDE_FONT, FDEGlassCard, hasDisplayText, useFDESceneFrame } from "./ui";

type FDEBulletChecklistProps = {
  step?: string;
  title?: string;
  topics?: string[];
  columns?: 1 | 2;
};

export const FDEBulletChecklist: React.FC<FDEBulletChecklistProps> = ({
  step,
  title,
  topics,
  columns = 1,
}) => {
  const frame = useFDESceneFrame();
  const { fps } = useVideoConfig();
  const visibleTopics = (topics ?? []).filter(hasDisplayText);
  const hasHeader = hasDisplayText(step) || hasDisplayText(title);
  if (!hasHeader && visibleTopics.length === 0) return null;

  return (
    <FDEGlassCard
      delay={10}
      style={{
        left: 72,
        top: 330,
        width: 936,
        padding: "28px 34px 26px",
        fontFamily: FDE_FONT,
      }}
    >
      {hasHeader ? (
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 16,
            paddingBottom: 19,
            marginBottom: 8,
            borderBottom: "1px solid rgba(125,211,252,0.22)",
          }}
        >
          {hasDisplayText(step) ? (
            <div
              style={{
                width: 48,
                height: 48,
                display: "grid",
                placeItems: "center",
                flexShrink: 0,
                borderRadius: 15,
                background: "linear-gradient(145deg,#0ea5e9,#6366f1)",
                boxShadow: "0 0 24px rgba(14,165,233,0.25)",
                color: "#f8fafc",
                fontSize: 18,
                fontWeight: 900,
              }}
            >
              {step}
            </div>
          ) : null}
          {hasDisplayText(title) ? (
            <div
              style={{
                color: "#f8fafc",
                fontSize: 36,
                lineHeight: 1.1,
                fontWeight: 850,
                letterSpacing: "-0.035em",
              }}
            >
              {title}
            </div>
          ) : null}
        </div>
      ) : null}
      {visibleTopics.length > 0 ? (
        <div
          style={{
            display: "grid",
            gridTemplateColumns: `repeat(${columns}, minmax(0, 1fr))`,
            columnGap: columns === 2 ? 28 : 0,
          }}
        >
          {visibleTopics.map((topic, index) => {
            const progress = spring({
              frame: Math.max(0, frame - 22 - index * 8),
              fps,
              config: { damping: 17, stiffness: 125, mass: 0.72 },
            });
            const opacity = interpolate(progress, [0, 1], [0, 1]);

            return (
              <div
                key={topic}
                style={{
                  minHeight: 49,
                  boxSizing: "border-box",
                  display: "flex",
                  alignItems: "center",
                  gap: 15,
                  borderBottom:
                    index < visibleTopics.length - columns
                      ? "1px solid rgba(148,163,184,0.12)"
                      : undefined,
                  opacity,
                  transform: `translateY(${interpolate(progress, [0, 1], [9, 0])}px)`,
                }}
              >
                <span
                  style={{
                    width: 9,
                    height: 9,
                    flexShrink: 0,
                    borderRadius: "50%",
                    background: "#67e8f9",
                    boxShadow: "0 0 11px rgba(103,232,249,0.75)",
                  }}
                />
                <span
                  style={{
                    color: "#e2e8f0",
                    fontSize: 30,
                    lineHeight: 1.25,
                    fontWeight: 650,
                  }}
                >
                  {topic}
                </span>
              </div>
            );
          })}
        </div>
      ) : null}
    </FDEGlassCard>
  );
};
