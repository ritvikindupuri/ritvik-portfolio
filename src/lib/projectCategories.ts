import { Bot, Cloud, Container, Network, Shield } from "lucide-react";

export const PROJECT_CATEGORIES = [
  { id: "security", label: "Security Engineering", icon: Shield },
  { id: "network", label: "Network Security", icon: Network },
  { id: "cloud", label: "Cloud Security & Reliability", icon: Cloud },
  { id: "devsecops", label: "Container & Kubernetes Security", icon: Container },
  { id: "ai", label: "Agentic Cybersecurity", icon: Bot },
] as const;

export type ProjectCategoryId = (typeof PROJECT_CATEGORIES)[number]["id"];

const CATEGORY_ALIASES: Record<string, ProjectCategoryId> = {
  security: "security",
  "security engineering": "security",
  network: "network",
  "network-security": "network",
  "network security": "network",
  cloud: "cloud",
  "cloud security": "cloud",
  "cloud security & reliability": "cloud",
  devsecops: "devsecops",
  devops: "devsecops",
  "cloud-infra": "devsecops",
  infrastructure: "devsecops",
  "cloud infrastructure & devsecops": "devsecops",
  "container & kubernetes security": "devsecops",
  "container security": "devsecops",
  ai: "ai",
  "agentic cybersecurity": "ai",
  "ai and cybersecurity": "ai",
};

export function normalizeProjectCategory(value?: string | null): ProjectCategoryId | null {
  if (!value) return null;
  const key = value.toLowerCase().trim();
  return CATEGORY_ALIASES[key] ?? null;
}

export function categoryFromKeywords(text: string): ProjectCategoryId {
  const haystack = text.toLowerCase();
  if (/(kubernetes|k8s|container|docker|falco|admission|kyverno|image digest)/.test(haystack)) {
    return "devsecops";
  }
  if (/(wireshark|packet|pfsense|firewall|network|pcap|ids)/.test(haystack)) {
    return "network";
  }
  if (/(aws|azure|cloud|iam|dfir|sre)/.test(haystack)) {
    return "cloud";
  }
  if (/(agent|llm|mcp|sandbox|honeypot|prompt|claude)/.test(haystack)) {
    return "ai";
  }
  return "security";
}
