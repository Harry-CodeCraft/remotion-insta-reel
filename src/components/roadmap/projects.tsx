import React from "react";
import { interpolate } from "remotion";
import { GlassCard, ROADMAP_FONT, useSceneFrame } from "./ui";

const projectItems = [
  { title: "Expense Tracker", detail: "CRUD · charts", icon: "↗" },
  { title: "Automation Tool", detail: "scripts · APIs", icon: "⌘" },
  { title: "FastAPI REST API", detail: "routes · data", icon: "⌁" },
];

export const ProjectCards: React.FC = () => (
  <div
    style={{
      position: "absolute",
      top: 164,
      left: 72,
      right: 72,
      display: "flex",
      gap: 14,
      fontFamily: ROADMAP_FONT,
    }}
  >
    {projectItems.map((project, index) => (
      <GlassCard
        key={project.title}
        delay={7 + index * 13}
        style={{
          position: "relative",
          flex: 1,
          minWidth: 0,
          height: 132,
          padding: "19px 18px",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          <span
            style={{
              width: 34,
              height: 34,
              display: "grid",
              placeItems: "center",
              borderRadius: 11,
              color: "#bfdbfe",
              background: "rgba(59,130,246,0.22)",
              fontSize: 20,
              fontWeight: 800,
            }}
          >
            {project.icon}
          </span>
          <span style={{ color: "#64748b", fontSize: 14 }}>
            0{index + 1}
          </span>
        </div>
        <div
          style={{
            marginTop: 13,
            fontSize: 18,
            fontWeight: 750,
            letterSpacing: "-0.02em",
          }}
        >
          {project.title}
        </div>
        <div style={{ marginTop: 5, color: "#94a3b8", fontSize: 14 }}>
          {project.detail}
        </div>
      </GlassCard>
    ))}
  </div>
);

export const ArchitectureDiagram: React.FC = () => {
  const frame = useSceneFrame();
  const packet = interpolate(frame, [100, 185], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const stages = ["PYTHON", "FASTAPI", "DATABASE", "API RESPONSE"];

  return (
    <GlassCard
      delay={92}
      style={{
        left: 72,
        top: 318,
        width: 936,
        height: 90,
        padding: "15px 20px",
        fontFamily: ROADMAP_FONT,
      }}
    >
      <div
        style={{
          position: "absolute",
          top: 13,
          left: 21,
          color: "#94a3b8",
          fontSize: 12,
          fontWeight: 800,
          letterSpacing: "0.16em",
        }}
      >
        REQUEST FLOW
      </div>
      <div
        style={{
          position: "absolute",
          left: 20,
          right: 20,
          bottom: 14,
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
        }}
      >
        {stages.map((stage, index) => (
          <React.Fragment key={stage}>
            <div
              style={{
                position: "relative",
                zIndex: 1,
                padding: "8px 11px",
                borderRadius: 10,
                border: "1px solid rgba(96,165,250,0.25)",
                background: "rgba(15,23,42,0.94)",
                color: "#dbeafe",
                fontSize: 14,
                fontWeight: 750,
                whiteSpace: "nowrap",
              }}
            >
              {stage}
            </div>
            {index < stages.length - 1 ? (
              <div
                style={{
                  position: "relative",
                  flex: 1,
                  height: 2,
                  margin: "0 9px",
                  background: `linear-gradient(90deg, rgba(96,165,250,${packet}), rgba(96,165,250,0.12))`,
                }}
              >
                <span
                  style={{
                    position: "absolute",
                    top: -3,
                    left: `${packet * 100}%`,
                    width: 8,
                    height: 8,
                    borderRadius: "50%",
                    background: "#7dd3fc",
                    boxShadow: "0 0 12px #38bdf8",
                    opacity: packet > 0 && packet < 1 ? 1 : 0,
                  }}
                />
              </div>
            ) : null}
          </React.Fragment>
        ))}
      </div>
    </GlassCard>
  );
};

const repositoryCategories = [
  "Build Your Own Database",
  "Build Your Own Web Server",
  "Build Your Own Neural Network",
];

export const GitHubRepositoryCard: React.FC = () => {
  const frame = useSceneFrame();
  const activeCategory = Math.min(
    repositoryCategories.length - 1,
    Math.max(0, Math.floor((frame - 300) / 30)),
  );

  return (
    <GlassCard
      delay={225}
      style={{
        left: 72,
        top: 426,
        width: 936,
        minHeight: 235,
        padding: "20px 24px",
        fontFamily: ROADMAP_FONT,
        borderColor: "rgba(134,239,172,0.24)",
      }}
    >
      <div
        style={{
          position: "absolute",
          top: -13,
          right: 22,
          padding: "7px 12px",
          borderRadius: 999,
          background: "linear-gradient(90deg,#16a34a,#22c55e)",
          color: "#f0fdf4",
          fontSize: 12,
          fontWeight: 850,
          letterSpacing: "0.1em",
          boxShadow: "0 0 20px rgba(34,197,94,0.3)",
        }}
      >
        BONUS RESOURCE
      </div>
      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: 10,
          color: "#f8fafc",
          fontSize: 21,
          fontWeight: 800,
          letterSpacing: "-0.025em",
        }}
      >
        <span style={{ color: "#86efac", fontSize: 23 }}>◉</span>
        BUILD YOUR OWN X
      </div>
      <div
        style={{
          marginTop: 5,
          color: "#93c5fd",
          fontSize: 14,
          fontFamily: '"SFMono-Regular", Consolas, monospace',
        }}
      >
        github.com/codecrafters-io/build-your-own-x
      </div>
      <div
        style={{
          display: "flex",
          gap: 9,
          marginTop: 15,
        }}
      >
        {repositoryCategories.map((category, index) => (
          <div
            key={category}
            style={{
              flex: 1,
              minWidth: 0,
              padding: "9px 10px",
              borderRadius: 10,
              background:
                activeCategory === index
                  ? "rgba(34,197,94,0.19)"
                  : "rgba(15,23,42,0.64)",
              border:
                activeCategory === index
                  ? "1px solid rgba(134,239,172,0.42)"
                  : "1px solid rgba(148,163,184,0.14)",
              color: activeCategory === index ? "#dcfce7" : "#cbd5e1",
              fontSize: 13,
              lineHeight: 1.3,
              fontWeight: 650,
              opacity: interpolate(
                frame,
                [240 + index * 14, 255 + index * 14],
                [0.5, 1],
                { extrapolateLeft: "clamp", extrapolateRight: "clamp" },
              ),
            }}
          >
            {category}
          </div>
        ))}
      </div>
      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: 8,
          marginTop: 13,
          color: "#bbf7d0",
          fontSize: 13,
          fontWeight: 800,
          letterSpacing: "0.08em",
        }}
      >
        <span>●</span>
        PYTHON TUTORIALS AVAILABLE
        <span style={{ color: "#cbd5e1", fontWeight: 500, letterSpacing: 0 }}>
          · choose Python-specific tutorials
        </span>
      </div>
    </GlassCard>
  );
};
