import React from "react";
import { FDEGlassCard, FDEProjectCard, FDEStepHeader } from "./ui";

const projects = [
  {
    title: "Enterprise RAG Application",
    labels: [
      "Document Intelligence",
      "Vector Search",
      "Hybrid Retrieval",
      "Source Citations",
    ],
  },
  {
    title: "AI Agent with Business Integrations",
    labels: [
      "Tool Calling",
      "MCP Integration",
      "Workflow Automation",
      "Human Approval",
    ],
  },
  {
    title: "AI-Powered Business Intelligence",
    labels: [
      "Natural Language SQL",
      "Database Integration",
      "Data Visualization",
      "Analytics",
    ],
  },
  {
    title: "Enterprise Customer Support AI",
    labels: [
      "AI Chatbot",
      "CRM Integration",
      "Ticket Automation",
      "Knowledge Retrieval",
    ],
  },
  {
    title: "Multi-Agent Workflow Automation",
    labels: [
      "Multi-Agent Systems",
      "Agent Orchestration",
      "Task Delegation",
      "Workflow Evaluation",
    ],
  },
  {
    title: "Production-Ready AI Platform",
    labels: [
      "LLM Observability",
      "Evaluation & Guardrails",
      "Caching",
      "Authentication & RBAC",
      "Cloud Deployment",
    ],
  },
];

export const FDEStep5: React.FC = () => (
  <>
    <FDEStepHeader
      step="05"
      title="05 — BUILD REAL-WORLD PROJECTS"
      accent="#22d3ee"
    />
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
        {projects.map((project, index) => (
          <FDEProjectCard
            key={project.title}
            index={index}
            title={project.title}
            labels={project.labels}
            delay={28 + index * 18}
          />
        ))}
      </div>
    </FDEGlassCard>
  </>
);
