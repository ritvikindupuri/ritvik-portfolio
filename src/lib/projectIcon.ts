import { normalizeProjectCategory, type ProjectCategoryId } from "@/lib/projectCategories";

export const PROJECT_ICON_IDS = [
  "falco-triage",
  "glyph-breaker",
  "container-lab",
  "containment",
  "cloud-pilot",
  "threat-lens",
  "blastline",
  "scry",
  "rule-proof",
  "cloud-strike",
  "build-breaker",
  "origin-trace",
  "shell-reach",
  "digest-watch",
  "wireshark-mcp",
  "agent-strike",
  "packet-sentry",
  "k8-admission",
  "deflectra",
  "escape-armed",
  "agent-pot",
  "pulse",
  "secbox",
  "bot-jail",
  "traceveil",
  "live-cve",
  "resilience-ops",
  "egress-gate",
  "weight-triage",
  "patch-gap",
  "core-ops",
  "fork-guard",
  "claim-bridge",
  "assume-bound",
  "dom-vault",
  "cloud-dfir",
  "strata",
  "cirrus",
  "karma",
  "spectra",
  "aegis",
  "aether",
  "chaff",
  "lume",
  "mcp-auditor",
  "aws-ir-pack",
  "tool",
  "shield",
  "network",
  "cloud",
  "container",
  "agent",
] as const;

export type ProjectIconId = (typeof PROJECT_ICON_IDS)[number];

export interface ProjectIconInput {
  title?: string | null;
  description?: string | null;
  category?: string | null;
  skills?: string[] | null;
  github?: string | null;
  icon?: string | null;
}

const CATEGORY_FALLBACK: Record<ProjectCategoryId, ProjectIconId> = {
  security: "shield",
  network: "network",
  cloud: "cloud",
  devsecops: "container",
  ai: "agent",
};

/** GitHub repo slug or title slug → bespoke icon. Add a row here for a new project icon. */
export const PROJECT_ICON_REGISTRY: Record<string, ProjectIconId> = {
  falcomcp: "falco-triage",
  falcotriage: "falco-triage",
  glyphbreaker: "glyph-breaker",
  containerizedattacks: "container-lab",
  containersecurityattackdetectionlab: "container-lab",
  containment: "containment",
  "cloudpilot-ai---aws-security-agent": "cloud-pilot",
  cloudpilotai: "cloud-pilot",
  "aegis-intel-scan": "threat-lens",
  threatlens: "threat-lens",
  "blastline-ai": "blastline",
  blastline: "blastline",
  "cipher-security": "scry",
  scry: "scry",
  ruleproof: "rule-proof",
  "cloudstrike-ai": "cloud-strike",
  cloudstrikeai: "cloud-strike",
  buildbreaker: "build-breaker",
  origintrace_devsecops: "origin-trace",
  origintrace: "origin-trace",
  shellreach: "shell-reach",
  digestwatch: "digest-watch",
  wireshark_mcp: "wireshark-mcp",
  wiresharkmcp: "wireshark-mcp",
  agentstrike: "agent-strike",
  packetsentry: "packet-sentry",
  k8admission: "k8-admission",
  "deflectra-waf": "deflectra",
  deflectra: "deflectra",
  escapearmed: "escape-armed",
  agentpot: "agent-pot",
  "pulse-ml": "pulse",
  pulse: "pulse",
  secbox: "secbox",
  botjail: "bot-jail",
  traceveil: "traceveil",
  livecve: "live-cve",
  resilienceops: "resilience-ops",
  egressgate: "egress-gate",
  "weight-triage-mcp": "weight-triage",
  weighttriagemcp: "weight-triage",
  patchgap: "patch-gap",
  sreproject: "core-ops",
  coreops: "core-ops",
  forkguard: "fork-guard",
  claimbridge: "claim-bridge",
  assumebound: "assume-bound",
  domvault: "dom-vault",
  "aws-cloud-dfir": "cloud-dfir",
  awsclouddfir: "cloud-dfir",
  strata: "strata",
  cirrus_cloud_audit: "cirrus",
  cirrus: "cirrus",
  karma: "karma",
  "spectra-ai---agentic-pentesting": "spectra",
  spectraai: "spectra",
  "aegis.ai": "aegis",
  aegisai: "aegis",
  "falcon-intelligence": "aether",
  aether: "aether",
  chaff: "chaff",
  "lume---skill-detection": "lume",
  lumeskilldetection: "lume",
  mcppackageimpersonationauditor: "mcp-auditor",
  awsirpack: "aws-ir-pack",
  awsirpackguarddutycloudtrailincidentresponse: "aws-ir-pack",
};

const TOOL_FALLBACK: Record<string, ProjectIconId> = {
  "mcp registry": "agent",
  "claude skill": "tool",
};

function isIconId(value: string): value is ProjectIconId {
  return (PROJECT_ICON_IDS as readonly string[]).includes(value);
}

function slugify(value: string) {
  return value.toLowerCase().replace(/[^a-z0-9]+/g, "");
}

function githubSlug(github?: string | null) {
  if (!github) return "";
  const parts = github.split("/").filter(Boolean);
  return (parts[parts.length - 1] || "").toLowerCase();
}

function titleSlug(title?: string | null) {
  if (!title) return "";
  return slugify(title.split(":")[0] || title);
}

export function resolveProjectIcon(input: ProjectIconInput): ProjectIconId {
  const override = input.icon?.trim().toLowerCase();
  if (override && isIconId(override)) return override;

  const fromGithub = PROJECT_ICON_REGISTRY[githubSlug(input.github)];
  if (fromGithub) return fromGithub;

  const fromTitle = PROJECT_ICON_REGISTRY[titleSlug(input.title)] || PROJECT_ICON_REGISTRY[slugify(input.title || "")];
  if (fromTitle) return fromTitle;

  const category = normalizeProjectCategory(input.category);
  if (category) return CATEGORY_FALLBACK[category];
  const toolCategory = input.category?.trim().toLowerCase() || "";
  if (toolCategory && TOOL_FALLBACK[toolCategory]) return TOOL_FALLBACK[toolCategory];
  if (toolCategory) return "tool";
  return "shield";
}
