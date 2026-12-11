import React from "react";
import { FDEBulletChecklist } from "./FDEBulletChecklist";

const topics = [
  "High-Level System Design (HLD)",
  "Low-Level Design (LLD)",
  "Microservices Architecture",
  "Distributed Systems",
  "API Design & Versioning",
  "Event-Driven Architecture",
  "Message Queues (Kafka / RabbitMQ)",
  "Scalability & Load Balancing",
  "Caching Strategies",
  "Database Design & Optimization",
  "Multi-Tenancy",
  "OAuth 2.0 & SSO",
  "Enterprise Integrations",
  "Reliability & Fault Tolerance",
];

export const FDEStep4: React.FC = () => (
  <FDEBulletChecklist
    step="04"
    title="04 — SYSTEM DESIGN & ENTERPRISE"
    topics={topics}
  />
);
