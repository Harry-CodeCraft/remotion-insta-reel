import React from "react";
import { FDEGlassCard, FDEProjectCard, FDEStepHeader } from "./ui";
import { hasDisplayText } from "./ui";

import type { FDEProjectSceneConfig } from "../../data/fdeRoadmapConfig";

export const FDEProjectStep: React.FC<
  Pick<FDEProjectSceneConfig, "stepNumber" | "title" | "projects">
> = ({ stepNumber, title, projects }) => {
  const visibleProjects = (projects ?? []).filter(
    (project) =>
      hasDisplayText(project.title) ||
      (project.labels ?? []).some(hasDisplayText),
  );
  const hasHeader = hasDisplayText(stepNumber) || hasDisplayText(title);
  if (!hasHeader && visibleProjects.length === 0) return null;

  return (
    <>
      {hasHeader ? (
        <FDEStepHeader step={stepNumber} title={title} accent="#22d3ee" />
      ) : null}
      {visibleProjects.length > 0 ? (
        <FDEGlassCard
          delay={14}
          style={{
            left: 72,
            top: 405,
            width: 936,
            height: 790,
            padding: 0,
            background: "transparent",
            border: "none",
            boxShadow: "none",
            backdropFilter: "none",
            WebkitBackdropFilter: "none",
          }}
        >
          <div
            style={{
              position: "absolute",
              inset: 0,
              display: "flex",
              flexDirection: "column",
              gap: 10,
              padding: 0,
              boxSizing: "border-box",
            }}
          >
            {visibleProjects.map((project, index) => (
              <FDEProjectCard
                key={`${project.title ?? "project"}-${index}`}
                index={index}
                title={project.title}
                labels={project.labels}
                delay={28 + index * 18}
              />
            ))}
          </div>
        </FDEGlassCard>
      ) : null}
    </>
  );
};
