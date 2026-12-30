/**
 * Portfolio-hosted PDFs for "View documentation" links.
 * Paths are served from public/docs on Cloudflare Pages.
 */
const docsByGithub: Record<string, string> = {
  "https://github.com/ritvikindupuri/PatchGap": "/docs/patchgap.pdf",
  "https://github.com/ritvikindupuri/AgentStrike": "/docs/agentstrike.pdf",
  "https://github.com/ritvikindupuri/AgentPot": "/docs/agentpot.pdf",
  "https://github.com/ritvikindupuri/Containment": "/docs/containment.pdf",
  "https://github.com/ritvikindupuri/Lume---Skill-detection": "/docs/lume.pdf",
  "https://github.com/ritvikindupuri/grok-bot-container-hardening-team": "/docs/container-hardening.pdf",
  "https://github.com/ritvikindupuri/EscapeArmed": "/docs/escapearmed.pdf",
  "https://github.com/ritvikindupuri/K8Admission": "/docs/k8admission.pdf",
  "https://github.com/ritvikindupuri/BuildBreaker": "/docs/buildbreaker.pdf",
  "https://github.com/ritvikindupuri/KARMA": "/docs/karma.pdf",
  "https://github.com/ritvikindupuri/CIRRUS_Cloud_Audit": "/docs/cirrus.pdf",
  "https://github.com/ritvikindupuri/OriginTrace_DevSecOps": "/docs/origintrace.pdf",
  "https://github.com/ritvikindupuri/CloudPilot-AI---AWS-Security-Agent": "/docs/cloudpilot.pdf",
  "https://github.com/ritvikindupuri/PenTest": "/docs/spectra.pdf",
  "https://github.com/ritvikindupuri/Spectra-AI---Agentic-Pentesting": "/docs/spectra.pdf",
  "https://github.com/ritvikindupuri/Aegis.ai": "/docs/aegis.pdf",
  "https://github.com/ritvikindupuri/Blastline-AI": "/docs/blastline.pdf",
  "https://github.com/ritvikindupuri/aws-cloud-dfir": "/docs/aws-cloud-dfir.pdf",
  "https://github.com/ritvikindupuri/ResilienceOps": "/docs/resilienceops.pdf",
  "https://github.com/ritvikindupuri/SREProject": "/docs/coreops.pdf",
  "https://github.com/ritvikindupuri/assumebound": "/docs/assumebound.pdf",
  "https://github.com/ritvikindupuri/Chaff": "/docs/chaff.pdf",
  "https://github.com/ritvikindupuri/BotJail": "/docs/botjail.pdf",
  "https://github.com/ritvikindupuri/LiveCVE": "/docs/livecve.pdf",
  "https://github.com/ritvikindupuri/ShellReach": "/docs/shellreach.pdf",
  "https://github.com/ritvikindupuri/DigestWatch": "/docs/digestwatch.pdf",
  "https://github.com/ritvikindupuri/FalcoMCP": "/docs/falco-triage.pdf",
  "https://github.com/ritvikindupuri/Deflectra-WAF": "/docs/deflectra.pdf",
  "https://github.com/ritvikindupuri/grok-bot-aws-attack-path-team": "/docs/aws-attack-paths.pdf",
  "https://github.com/ritvikindupuri/EgressGate": "/docs/egressgate.pdf",
  "https://github.com/ritvikindupuri/ForkGuard": "/docs/forkguard.pdf",
  "https://github.com/ritvikindupuri/RuleProof": "/docs/ruleproof.pdf",
  "https://github.com/ritvikindupuri/DOMVault": "/docs/domvault.pdf",
  "https://github.com/ritvikindupuri/Wireshark_MCP": "/docs/wireshark-mcp.pdf",
  "https://github.com/ritvikindupuri/PacketSentry": "/docs/packetsentry.pdf",
  "https://github.com/ritvikindupuri/PULSE-ML": "/docs/pulse.pdf",
};

export function docUrlForGithub(url?: string | null): string | undefined {
  if (!url) return undefined;
  return docsByGithub[url.replace(/\/$/, "")];
}

export function githubUrlsForDoc(docUrl?: string | null): string[] {
  if (!docUrl) return [];
  const path = docUrl.replace(/^https?:\/\/[^/]+/, "");
  return Object.entries(docsByGithub)
    .filter(([, url]) => url === docUrl || url === path)
    .map(([github]) => github);
}
