import React from "react";
import { FDEBulletChecklist } from "./FDEBulletChecklist";

const topics = [
  "AWS Fundamentals",
  "IAM & Security",
  "EC2, S3 & Lambda",
  "Docker",
  "Kubernetes",
  "CI/CD Pipelines",
  "Terraform (Infrastructure as Code)",
  "Cloud Networking",
  "Serverless Architecture",
  "Monitoring & Logging",
  "Prometheus & Grafana",
  "Deployment & Scaling",
  "Secrets Management",
  "Infrastructure Security",
];

export const FDEStep3: React.FC = () => (
  <FDEBulletChecklist
    step="03"
    title="03 — MASTER CLOUD & DEVOPS"
    topics={topics}
  />
);
