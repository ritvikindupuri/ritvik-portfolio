import { normalizeProjectCategory, type ProjectCategoryId } from "@/lib/projectCategories";

export const PROJECT_ICON_NAMES = [
  "cloud",
  "container",
  "kubernetes",
  "shield",
  "agent",
  "network",
  "terminal",
  "lock",
  "scan",
] as const;

export type ProjectIconName = (typeof PROJECT_ICON_NAMES)[number];

export interface ProjectIconInput {
  title?: string | null;
  description?: string | null;
  category?: string | null;
  skills?: string[] | null;
  github?: string | null;
  icon?: string | null;
}

const CATEGORY_DEFAULT: Record<ProjectCategoryId, ProjectIconName> = {
  security: "shield",
  network: "network",
  cloud: "cloud",
  devsecops: "container",
  ai: "agent",
};

function isIconName(value: string): value is ProjectIconName {
  return (PROJECT_ICON_NAMES as readonly string[]).includes(value);
}

function textOf(parts: Array<string | null | undefined>) {
  return parts.filter(Boolean).join(" ").toLowerCase();
}

function iconFromKeywords(text: string, category: ProjectCategoryId | null): ProjectIconName | null {
  if (/(kubernetes|k8s|admission|kyverno)/.test(text)) return "kubernetes";
  if (/(sandbox|egress|secretless|jail|vault|isolation)/.test(text)) return "lock";
  if (/(scanner|cve|vulnerabilit|triage)/.test(text) && category !== "network") return "scan";
  if (/(terminal|\bcli\b|shell)/.test(text) && !/(sandbox|agent)/.test(text)) return "terminal";
  if (/(container|docker|falco)/.test(text)) return "container";
  if (/(wireshark|packet|pfsense|firewall|network|pcap)/.test(text)) return "network";
  if (/(agent|llm|mcp|honeypot|prompt)/.test(text)) return "agent";
  if (/(aws|azure|cloud|iam)/.test(text)) return "cloud";
  if (/(lock|secret)/.test(text)) return "lock";
  if (/(scan|audit)/.test(text)) return "scan";
  return null;
}

export function projectIconSeed(input: ProjectIconInput): number {
  const source = (input.github || input.title || input.category || "project").trim().toLowerCase();
  let hash = 2166136261;
  for (let i = 0; i < source.length; i += 1) {
    hash ^= source.charCodeAt(i);
    hash = Math.imul(hash, 16777619);
  }
  return hash >>> 0;
}

export function resolveProjectIcon(input: ProjectIconInput): ProjectIconName {
  const override = input.icon?.trim().toLowerCase();
  if (override && isIconName(override)) return override;

  const category = normalizeProjectCategory(input.category);
  const titleText = textOf([input.title, input.github]);
  const fromTitle = iconFromKeywords(titleText, category);
  if (fromTitle === "kubernetes" || fromTitle === "lock" || fromTitle === "scan" || fromTitle === "terminal") {
    return fromTitle;
  }

  if (category) return CATEGORY_DEFAULT[category];
  if (fromTitle) return fromTitle;

  const fromDescription = iconFromKeywords(textOf([input.description]), category);
  return fromDescription ?? "shield";
}
