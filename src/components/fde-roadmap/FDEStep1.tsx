import React from "react";
import { FDEBulletChecklist } from "./FDEBulletChecklist";

const topics = [
  "Python",
  "JavaScript / TypeScript",
  "Node.js",
  "FastAPI",
  "REST APIs",
  "SQL / PostgreSQL",
  "MongoDB",
  "Redis",
  "Authentication & Authorization",
  "Data Structures & Algorithms",
  "Object-Oriented Programming",
  "Git & GitHub",
  "Testing & Debugging",
];

export const FDEStep1: React.FC = () => (
  <FDEBulletChecklist
    step="01"
    title="01 — MASTER SOFTWARE ENGINEERING"
    topics={topics}
  />
);
