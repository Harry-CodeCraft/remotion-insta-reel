import React from "react";
import { interpolate } from "remotion";
import {
  ConceptChip,
  GlassCard,
  ROADMAP_FONT,
  useSceneFrame,
} from "./ui";

const repoNames = [
  "Python Expense Tracker",
  "Automation Tool",
  "FastAPI Backend",
];

export const GitHubProfileCard: React.FC = () => {
  const frame = useSceneFrame();
  const readmeHeight = interpolate(frame, [90, 118], [18, 68], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const graphCells = Array.from({ length: 42 }, (_, index) => {
    const level = (index * 7 + Math.floor(index / 6) * 3) % 5;
    return ["rgba(148,163,184,0.12)", "#14532d", "#166534", "#15803d", "#22c55e"][
      level
    ];
  });

  return (
    <GlassCard
      delay={8}
      style={{
        left: 72,
        top: 164,
        width: 936,
        height: 330,
        padding: "20px 23px",
        fontFamily: ROADMAP_FONT,
      }}
    >
      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: 13,
          paddingBottom: 15,
          borderBottom: "1px solid rgba(148,163,184,0.17)",
        }}
      >
        <div
          style={{
            width: 43,
            height: 43,
            display: "grid",
            placeItems: "center",
            borderRadius: "50%",
            background: "linear-gradient(140deg,#334155,#64748b)",
            color: "#f8fafc",
            fontSize: 20,
            fontWeight: 800,
          }}
        >
          GH
        </div>
        <div style={{ flex: 1 }}>
          <div style={{ fontSize: 19, fontWeight: 800 }}>developer</div>
          <div style={{ marginTop: 3, color: "#94a3b8", fontSize: 13 }}>
            Building in public · Python developer
          </div>
        </div>
        <div
          style={{
            padding: "7px 11px",
            borderRadius: 9,
            border: "1px solid rgba(148,163,184,0.27)",
            color: "#cbd5e1",
            fontSize: 13,
            fontWeight: 700,
          }}
        >
          PROFILE
        </div>
      </div>
      <div
        style={{
          display: "flex",
          gap: 10,
          marginTop: 13,
        }}
      >
        {repoNames.map((name, index) => (
          <div
            key={name}
            style={{
              flex: 1,
              minWidth: 0,
              padding: "10px 12px",
              borderRadius: 10,
              background: "rgba(15,23,42,0.78)",
              border: "1px solid rgba(148,163,184,0.17)",
              opacity: interpolate(frame, [22 + index * 13, 35 + index * 13], [0, 1], {
                extrapolateLeft: "clamp",
                extrapolateRight: "clamp",
              }),
            }}
          >
            <div
              style={{
                color: "#93c5fd",
                fontSize: 14,
                fontWeight: 750,
                whiteSpace: "nowrap",
              }}
            >
              ◉&nbsp; {name}
            </div>
            <div style={{ marginTop: 6, color: "#94a3b8", fontSize: 12 }}>
              Python&nbsp; · &nbsp;README
            </div>
          </div>
        ))}
      </div>
      <div style={{ display: "flex", gap: 12, marginTop: 13 }}>
        <div
          style={{
            flex: 1.2,
            height: 84,
            overflow: "hidden",
            padding: "10px 12px",
            borderRadius: 10,
            background: "rgba(15,23,42,0.78)",
            border: "1px solid rgba(148,163,184,0.17)",
          }}
        >
          <div style={{ color: "#cbd5e1", fontSize: 12, fontWeight: 800 }}>
            README.md
          </div>
          <div
            style={{
              height: readmeHeight,
              marginTop: 7,
              borderRadius: 6,
              background:
                "linear-gradient(180deg,rgba(96,165,250,0.36) 0 7px, transparent 7px 15px, rgba(148,163,184,0.2) 15px 20px, transparent 20px 28px, rgba(148,163,184,0.14) 28px)",
            }}
          />
        </div>
        <div
          style={{
            flex: 1,
            height: 84,
            padding: "10px 12px",
            borderRadius: 10,
            background: "rgba(15,23,42,0.78)",
            border: "1px solid rgba(148,163,184,0.17)",
          }}
        >
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              color: "#cbd5e1",
              fontSize: 12,
              fontWeight: 750,
            }}
          >
            <span>CONTRIBUTIONS</span>
            <span style={{ color: "#86efac" }}>THIS YEAR</span>
          </div>
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(14, 1fr)",
              gridTemplateRows: "repeat(3, 10px)",
              gap: 3,
              marginTop: 9,
            }}
          >
            {graphCells.map((color, index) => (
              <span
                key={index}
                style={{
                  borderRadius: 2,
                  background: color,
                  opacity: frame > 125 + index * 0.5 ? 1 : 0.48,
                }}
              />
            ))}
          </div>
        </div>
      </div>
    </GlassCard>
  );
};

export const DeploymentWorkflow: React.FC = () => {
  const frame = useSceneFrame();
  const stages = ["BUILD", "GITHUB", "DEPLOY", "SHOWCASE"];

  return (
    <>
      <GlassCard
        delay={132}
        style={{
          left: 72,
          top: 510,
          width: 936,
          height: 112,
          padding: "16px 18px",
          fontFamily: ROADMAP_FONT,
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
        }}
      >
        {stages.map((stage, index) => {
          const lit = frame >= 150 + index * 16;
          return (
            <React.Fragment key={stage}>
              <div
                style={{
                  padding: "10px 13px",
                  borderRadius: 10,
                  border: `1px solid ${lit ? "rgba(134,239,172,0.35)" : "rgba(148,163,184,0.2)"}`,
                  background: lit ? "rgba(22,101,52,0.26)" : "rgba(15,23,42,0.7)",
                  color: lit ? "#dcfce7" : "#cbd5e1",
                  fontSize: 14,
                  fontWeight: 800,
                  letterSpacing: "0.04em",
                  whiteSpace: "nowrap",
                }}
              >
                {lit ? "✓ " : ""}
                {stage}
              </div>
              {index < stages.length - 1 ? (
                <span style={{ color: "#64748b", fontSize: 18 }}>→</span>
              ) : null}
            </React.Fragment>
          );
        })}
        <div
          style={{
            width: 184,
            marginLeft: 8,
            padding: "8px 10px",
            border: "1px solid rgba(134,239,172,0.3)",
            borderRadius: 10,
            background: "rgba(15,23,42,0.8)",
            color: "#86efac",
            fontSize: 12,
            fontWeight: 750,
            lineHeight: 1.35,
          }}
        >
          <div style={{ color: "#cbd5e1", marginBottom: 4 }}>
            ● ● ●&nbsp; LIVE SITE
          </div>
          portfolio.dev&nbsp; ↗
        </div>
      </GlassCard>

      <GlassCard
        delay={198}
        style={{
          left: 72,
          top: 639,
          width: 936,
          minHeight: 92,
          padding: "17px 22px",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          fontFamily: ROADMAP_FONT,
          borderColor: "rgba(96,165,250,0.3)",
        }}
      >
        <div>
          <div
            style={{
              color: "#bfdbfe",
              fontSize: 19,
              lineHeight: 1.2,
              fontWeight: 850,
              letterSpacing: "-0.02em",
              textShadow: "0 0 20px rgba(96,165,250,0.32)",
            }}
          >
            MAKE YOUR WORK VISIBLE TO RECRUITERS.
          </div>
          <div style={{ marginTop: 7, color: "#94a3b8", fontSize: 13 }}>
            GITHUB PROFILE&nbsp; · &nbsp;LIVE PROJECTS&nbsp; · &nbsp;RESUME
          </div>
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: 9 }}>
          <div
            style={{
              padding: "8px 12px",
              border: "1px solid rgba(148,163,184,0.24)",
              borderRadius: 11,
              background: "rgba(15,23,42,0.75)",
              color: "#cbd5e1",
              fontSize: 11,
              fontWeight: 800,
              lineHeight: 1.45,
              whiteSpace: "nowrap",
            }}
          >
            RESUME · GITHUB
            <br />
            <span style={{ color: "#93c5fd", fontSize: 12 }}>
              github.com/developer ↗
            </span>
          </div>
          <div
            style={{
              width: 42,
              height: 42,
              display: "grid",
              placeItems: "center",
              borderRadius: 13,
              background: "linear-gradient(140deg,#2563eb,#22c55e)",
              color: "#f8fafc",
              fontSize: 21,
              fontWeight: 900,
              boxShadow: "0 0 28px rgba(96,165,250,0.34)",
              transform: `scale(${interpolate(frame, [215, 240], [0.65, 1], {
                extrapolateLeft: "clamp",
                extrapolateRight: "clamp",
              })})`,
            }}
          >
            ★
          </div>
        </div>
      </GlassCard>

      <div
        style={{
          position: "absolute",
          top: 747,
          left: 80,
          right: 80,
          display: "flex",
          justifyContent: "center",
        }}
      >
        <ConceptChip
          label="ACHIEVEMENT UNLOCKED · PORTFOLIO READY"
          delay={244}
          accent="#86efac"
        />
      </div>
    </>
  );
};
