import type { ProjectIconName } from "@/lib/projectIcon";

const stroke = {
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.5,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
};

export const ProjectGlyph = ({ name, live }: { name: ProjectIconName; live: boolean }) => {
  return (
    <svg
      viewBox="0 0 48 48"
      className={`project-glyph h-8 w-8 text-primary sm:h-9 sm:w-9 ${live ? "is-live" : ""}`}
      aria-hidden
    >
      {name === "cloud" ? <CloudGlyph /> : null}
      {name === "container" ? <ContainerGlyph /> : null}
      {name === "kubernetes" ? <KubernetesGlyph /> : null}
      {name === "shield" ? <ShieldGlyph /> : null}
      {name === "agent" ? <AgentGlyph /> : null}
      {name === "network" ? <NetworkGlyph /> : null}
      {name === "terminal" ? <TerminalGlyph /> : null}
      {name === "lock" ? <LockGlyph /> : null}
      {name === "scan" ? <ScanGlyph /> : null}
    </svg>
  );
};

function CloudGlyph() {
  return (
    <g className="glyph-cloud" {...stroke}>
      <path d="M16 31.5h16.2a6.3 6.3 0 0 0 .4-12.6 8.4 8.4 0 0 0-16.1-1.7A6.2 6.2 0 0 0 16 31.5Z" />
      <path d="M19.5 35.5h9" className="glyph-cloud-line" />
    </g>
  );
}

function ContainerGlyph() {
  return (
    <g {...stroke}>
      <path d="M12 18.5 24 13l12 5.5v15L24 39 12 33.5v-15Z" />
      <path d="M12 18.5 24 24l12-5.5" />
      <path d="M24 24v15" />
      <g className="glyph-lock">
        <rect x="20.2" y="27.2" width="7.6" height="6.2" rx="0.8" />
        <path d="M22 27.2v-1.6a2 2 0 0 1 4 0v1.6" className="glyph-shackle" />
      </g>
    </g>
  );
}

function KubernetesGlyph() {
  return (
    <g className="glyph-wheel" {...stroke}>
      <circle cx="24" cy="24" r="11.5" />
      <circle cx="24" cy="24" r="3.2" />
      <path d="M24 12.5v5.2M24 30.3v5.2M12.5 24h5.2M30.3 24h5.2M15.8 15.8l3.7 3.7M28.5 28.5l3.7 3.7M32.2 15.8l-3.7 3.7M19.5 28.5l-3.7 3.7" />
    </g>
  );
}

function ShieldGlyph() {
  return (
    <g {...stroke}>
      <path d="M24 10.5 35 14.2v9.4c0 7.1-4.6 11.6-11 13.9-6.4-2.3-11-6.8-11-13.9v-9.4L24 10.5Z" />
      <path d="M16.5 23.5h15" className="glyph-scan" />
    </g>
  );
}

function AgentGlyph() {
  return (
    <g {...stroke}>
      <circle cx="24" cy="24" r="3.1" className="glyph-pulse" />
      <circle cx="14" cy="16.5" r="2.3" className="glyph-node glyph-node-a" />
      <circle cx="34.5" cy="17.5" r="2.3" className="glyph-node glyph-node-b" />
      <circle cx="16" cy="33.5" r="2.3" className="glyph-node glyph-node-c" />
      <circle cx="33.5" cy="32.5" r="2.3" className="glyph-node glyph-node-d" />
      <path d="M16.1 18.2 21.4 22.1M32.4 19.1 26.7 22.3M17.8 31.8 21.6 26.4M31.6 30.9 26.6 26.5" />
    </g>
  );
}

function NetworkGlyph() {
  return (
    <g {...stroke}>
      <circle cx="14" cy="24" r="2.4" className="glyph-node glyph-node-a" />
      <circle cx="24" cy="14.5" r="2.4" className="glyph-node glyph-node-b" />
      <circle cx="34" cy="24" r="2.4" className="glyph-node glyph-node-c" />
      <circle cx="24" cy="33.5" r="2.4" className="glyph-node glyph-node-d" />
      <path d="M16.2 22.6 21.8 16.4M26.2 16.4 31.8 22.6M31.8 25.4 26.2 31.6M21.8 31.6 16.2 25.4M16.4 24h15.2" />
    </g>
  );
}

function TerminalGlyph() {
  return (
    <g {...stroke}>
      <rect x="10.5" y="13" width="27" height="22" rx="1.5" />
      <path d="M10.5 18h27" />
      <path d="M16 24.5 19.5 27.5 16 30.5" />
      <path d="M22.5 30.5h7" className="glyph-cursor" />
    </g>
  );
}

function LockGlyph() {
  return (
    <g {...stroke}>
      <rect x="15" y="22" width="18" height="14" rx="1.4" />
      <path d="M19 22v-3.4a5 5 0 0 1 10 0V22" className="glyph-shackle" />
      <circle cx="24" cy="28.6" r="1.3" />
      <path d="M24 29.9v2.4" />
    </g>
  );
}

function ScanGlyph() {
  return (
    <g {...stroke}>
      <path d="M15 12.5h12.5L33 18v17.5H15v-23Z" />
      <path d="M27.5 12.5V18H33" />
      <path d="M18.5 23h11M18.5 27h8" />
      <path d="M13.5 21.5h21" className="glyph-scan" />
    </g>
  );
}
