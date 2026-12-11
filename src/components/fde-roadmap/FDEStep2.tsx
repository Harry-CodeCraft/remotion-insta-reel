import React from "react";
import { FDEBulletChecklist } from "./FDEBulletChecklist";

const topics = [
  "LLM Fundamentals",
  "Transformers & Attention",
  "Tokenization",
  "Prompt Engineering",
  "Embeddings",
  "Vector Databases",
  "RAG (Retrieval-Augmented Generation)",
  "Function Calling & Tool Use",
  "AI Agents",
  "MCP (Model Context Protocol)",
  "Fine-tuning (LoRA / QLoRA)",
  "LLM Evaluation",
  "Guardrails & AI Safety",
  "LLM Observability",
];

export const FDEStep2: React.FC = () => (
  <FDEBulletChecklist
    step="02"
    title="02 — LEARN AI ENGINEERING"
    topics={topics}
  />
);
