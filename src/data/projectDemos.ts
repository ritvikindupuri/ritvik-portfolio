/**
 * Portfolio-hosted demo videos for Project Archive cards.
 * Media lives under public/demos, except entries that reuse an existing repo video.
 */

export interface ProjectDemo {
  slug: string;
  poster: string;
  videoSrc?: string;
  youtubeUrl?: string;
}

interface DemoRecord {
  slug: string;
  githubUrls: string[];
  poster: string;
  videoSrc?: string;
  youtubeUrl?: string;
}

const demoRecords: DemoRecord[] = [
  {
    slug: "claimbridge",
    githubUrls: ["https://github.com/ritvikindupuri/ClaimBridge"],
    poster: "/demos/posters/claimbridge.jpg",
    videoSrc: "/demos/videos/claimbridge.mp4",
  },
  {
    slug: "mantis",
    githubUrls: ["https://github.com/ritvikindupuri/Mantis"],
    poster: "/demos/posters/mantis.jpg",
    videoSrc: "/demos/videos/mantis.mp4",
  },
  {
    slug: "patchgap",
    githubUrls: ["https://github.com/ritvikindupuri/PatchGap"],
    poster: "/demos/posters/patchgap.jpg",
    videoSrc: "/demos/videos/patchgap.mp4",
  },
  {
    slug: "domvault",
    githubUrls: ["https://github.com/ritvikindupuri/DOMVault"],
    poster: "/demos/posters/domvault.jpg",
    videoSrc: "/demos/videos/domvault.mp4",
  },
  {
    slug: "ruleproof",
    githubUrls: ["https://github.com/ritvikindupuri/RuleProof"],
    poster: "/demos/posters/ruleproof.jpg",
    videoSrc: "/demos/videos/ruleproof.mp4",
  },
  {
    slug: "shellreach",
    githubUrls: ["https://github.com/ritvikindupuri/ShellReach"],
    poster: "/demos/posters/shellreach.jpg",
    videoSrc: "/demos/videos/shellreach.mp4",
  },
  {
    slug: "digestwatch",
    githubUrls: ["https://github.com/ritvikindupuri/DigestWatch"],
    poster: "/demos/posters/digestwatch.jpg",
    videoSrc: "/demos/videos/digestwatch.mp4",
  },
  {
    slug: "botjail",
    githubUrls: ["https://github.com/ritvikindupuri/BotJail"],
    poster: "/demos/posters/botjail.jpg",
    videoSrc: "/demos/videos/botjail.mp4",
  },
  {
    slug: "egressgate",
    githubUrls: ["https://github.com/ritvikindupuri/EgressGate"],
    poster: "/demos/posters/egressgate.jpg",
    videoSrc: "/demos/videos/egressgate.mp4",
  },
  {
    slug: "forkguard",
    githubUrls: ["https://github.com/ritvikindupuri/ForkGuard"],
    poster: "/demos/posters/forkguard.jpg",
    videoSrc: "/demos/videos/forkguard.mp4",
  },
  {
    slug: "containment",
    githubUrls: ["https://github.com/ritvikindupuri/Containment"],
    poster: "/demos/posters/containment.jpg",
    videoSrc: "/videos/containment-demo.mp4",
  },
  {
    slug: "spectra-ai",
    githubUrls: [
      "https://github.com/ritvikindupuri/PenTest",
      "https://github.com/ritvikindupuri/Spectra-AI---Agentic-Pentesting",
    ],
    poster: "/demos/posters/spectra-ai.jpg",
    videoSrc: "/videos/spectra-demo.mp4",
  },
  {
    slug: "cloudpilot",
    githubUrls: ["https://github.com/ritvikindupuri/CloudPilot-AI---AWS-Security-Agent"],
    poster: "/demos/posters/cloudpilot.jpg",
    videoSrc: "/demos/videos/cloudpilot.mp4",
  },
  {
    slug: "cirrus",
    githubUrls: ["https://github.com/ritvikindupuri/CIRRUS_Cloud_Audit"],
    poster: "/demos/posters/cirrus.jpg",
    videoSrc: "/demos/videos/cirrus.mp4",
  },
  {
    slug: "aws-attack-paths",
    githubUrls: ["https://github.com/ritvikindupuri/grok-bot-aws-attack-path-team"],
    poster: "/demos/posters/aws-attack-paths.jpg",
    videoSrc: "/demos/videos/aws-attack-paths.mp4",
  },
  {
    slug: "falco-triage",
    githubUrls: ["https://github.com/ritvikindupuri/FalcoMCP"],
    poster: "/demos/posters/falco-triage.jpg",
    videoSrc: "/demos/videos/falco-triage.mp4",
  },
  {
    slug: "agentpot",
    githubUrls: ["https://github.com/ritvikindupuri/AgentPot"],
    poster: "/demos/posters/agentpot.jpg",
    videoSrc: "/demos/videos/agentpot.mp4",
  },
  {
    slug: "blastline",
    githubUrls: ["https://github.com/ritvikindupuri/Blastline-AI"],
    poster: "/demos/posters/blastline.jpg",
    youtubeUrl: "https://www.youtube.com/watch?v=gk7spLDEMfA",
  },
  {
    slug: "agentstrike",
    githubUrls: ["https://github.com/ritvikindupuri/AgentStrike"],
    poster: "/demos/posters/agentstrike.jpg",
    videoSrc: "/demos/videos/agentstrike.mp4",
  },
  {
    slug: "k8admission",
    githubUrls: ["https://github.com/ritvikindupuri/K8Admission"],
    poster: "/demos/posters/k8admission.jpg",
    videoSrc: "/demos/videos/k8admission.mp4",
  },
  {
    slug: "coreops",
    githubUrls: ["https://github.com/ritvikindupuri/SREProject"],
    poster: "/demos/posters/coreops.jpg",
    videoSrc: "/demos/videos/coreops.mp4",
  },
  {
    slug: "origintrace",
    githubUrls: ["https://github.com/ritvikindupuri/OriginTrace_DevSecOps"],
    poster: "/demos/posters/origintrace.jpg",
    videoSrc: "/demos/videos/origintrace.mp4",
  },
  {
    slug: "buildbreaker",
    githubUrls: ["https://github.com/ritvikindupuri/BuildBreaker"],
    poster: "/demos/posters/buildbreaker.jpg",
    videoSrc: "/demos/videos/buildbreaker.mp4",
  },
  {
    slug: "escapearmed",
    githubUrls: ["https://github.com/ritvikindupuri/EscapeArmed"],
    poster: "/demos/posters/escapearmed.jpg",
    videoSrc: "/demos/videos/escapearmed.mp4",
  },
  {
    slug: "wireshark-mcp",
    githubUrls: ["https://github.com/ritvikindupuri/Wireshark_MCP"],
    poster: "/demos/posters/wireshark-mcp.jpg",
    videoSrc: "/demos/videos/wireshark-mcp.mp4",
  },
  {
    slug: "livecve",
    githubUrls: ["https://github.com/ritvikindupuri/LiveCVE"],
    poster: "/demos/posters/livecve.jpg",
    videoSrc: "/demos/videos/livecve.mp4",
  },
  {
    slug: "packetsentry",
    githubUrls: ["https://github.com/ritvikindupuri/PacketSentry"],
    poster: "/demos/posters/packetsentry.jpg",
    videoSrc: "/demos/videos/packetsentry.mp4",
  },
  {
    slug: "deflectra",
    githubUrls: ["https://github.com/ritvikindupuri/Deflectra-WAF"],
    poster: "/demos/posters/deflectra.jpg",
    videoSrc: "/demos/videos/deflectra.mp4",
  },
];

export const PROJECT_DEMOS = demoRecords;

export function normalizeGithubUrl(url?: string | null): string | undefined {
  if (!url) return undefined;
  const trimmed = url.trim();
  if (!trimmed) return undefined;

  try {
    const parsed = new URL(trimmed);
    const host = parsed.hostname.replace(/^www\./i, "").toLowerCase();
    const path = parsed.pathname.replace(/\/+$/, "").replace(/\.git$/i, "").toLowerCase();
    return `${host}${path}`;
  } catch {
    return trimmed.replace(/\/+$/, "").replace(/\.git$/i, "").toLowerCase();
  }
}

const demosByGithub = new Map<string, ProjectDemo>();

for (const record of demoRecords) {
  const demo: ProjectDemo = {
    slug: record.slug,
    poster: record.poster,
    videoSrc: record.videoSrc,
    youtubeUrl: record.youtubeUrl,
  };
  for (const githubUrl of record.githubUrls) {
    const key = normalizeGithubUrl(githubUrl);
    if (key) demosByGithub.set(key, demo);
  }
}

export function demoForGithub(url?: string | null): ProjectDemo | undefined {
  const key = normalizeGithubUrl(url);
  if (!key) return undefined;
  return demosByGithub.get(key);
}

export function youtubeVideoId(url: string): string | undefined {
  return url.match(
    /(?:youtu\.be\/|youtube\.com\/(?:embed\/|v\/|watch\?v=|watch\?.+&v=)|youtube-nocookie\.com\/embed\/)([^&\n?#]+)/,
  )?.[1];
}

export function youtubeEmbedUrl(url: string): string | undefined {
  const videoId = youtubeVideoId(url);
  if (!videoId) return undefined;
  const origin = typeof window !== "undefined" ? `&origin=${encodeURIComponent(window.location.origin)}` : "";
  return `https://www.youtube.com/embed/${videoId}?rel=0${origin}`;
}

export function youtubeNocookieEmbedUrl(url: string, autoplay = false): string | undefined {
  const videoId = youtubeVideoId(url);
  if (!videoId) return undefined;
  const params = new URLSearchParams({ rel: "0" });
  if (autoplay) params.set("autoplay", "1");
  return `https://www.youtube-nocookie.com/embed/${videoId}?${params.toString()}`;
}

export function youtubeThumbnailUrl(url: string): string | undefined {
  const videoId = youtubeVideoId(url);
  if (!videoId) return undefined;
  return `https://i.ytimg.com/vi/${videoId}/hqdefault.jpg`;
}
