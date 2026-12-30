import type { ProjectIconName } from "@/lib/projectIcon";
import { useId } from "react";

type SceneProps = {
  seed: number;
  brass: string;
};

const hair = {
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
};

const mid = {
  ...hair,
  strokeWidth: 1.45,
};

const heavy = {
  ...hair,
  strokeWidth: 1.9,
};

export const ProjectGlyph = ({
  name,
  seed,
  live,
}: {
  name: ProjectIconName;
  seed: number;
  live: boolean;
}) => {
  const rawId = useId().replace(/:/g, "");
  const brass = `brass-${rawId}`;
  const glow = `glow-${rawId}`;
  const grid = `grid-${rawId}`;
  const scene = { seed, brass };

  return (
    <svg
      viewBox="0 0 64 64"
      className={`project-glyph ${live ? "is-live" : ""}`}
      data-scene={name}
      aria-hidden
    >
      <defs>
        <linearGradient id={brass} x1="6" y1="4" x2="58" y2="60" gradientUnits="userSpaceOnUse">
          <stop offset="0" stopColor="#e4c48a" />
          <stop offset="0.5" stopColor="#c19d67" />
          <stop offset="1" stopColor="#f0c57a" />
        </linearGradient>
        <radialGradient id={glow} cx="48%" cy="40%" r="62%">
          <stop offset="0" stopColor="#e0b56a" stopOpacity="0.34" />
          <stop offset="1" stopColor="#c19d67" stopOpacity="0" />
        </radialGradient>
        <pattern id={grid} width="7" height="7" patternUnits="userSpaceOnUse">
          <path d="M7 0H0V7" fill="none" stroke="#c19d67" strokeWidth="0.55" opacity="0.28" />
        </pattern>
      </defs>
      <rect className="vignette-glow" x="2" y="2" width="60" height="60" fill={`url(#${glow})`} />
      <g className="layer-back">
        <rect x="5" y="5" width="54" height="54" fill={`url(#${grid})`} />
      </g>
      {name === "container" ? <ContainerScene {...scene} /> : null}
      {name === "kubernetes" ? <KubernetesScene {...scene} /> : null}
      {name === "cloud" ? <CloudScene {...scene} /> : null}
      {name === "network" ? <NetworkScene {...scene} /> : null}
      {name === "agent" ? <AgentScene {...scene} /> : null}
      {name === "lock" ? <LockScene {...scene} /> : null}
      {name === "shield" || name === "scan" || name === "terminal" ? (
        <SecurityScene {...scene} kind={name} />
      ) : null}
    </svg>
  );
};

function ContainerScene({ seed, brass }: SceneProps) {
  const layers = 3 + (seed % 2);
  const flagged = 1 + (seed % (layers - 1));
  const top = 16;
  const gap = layers === 4 ? 9.2 : 11.2;

  return (
    <>
      <g className="layer-mid" opacity="0.45">
        <path d="M17 14.5 32 8 47 14.5 32 21Z" {...hair} />
      </g>
      <g className="layer-front">
        {Array.from({ length: layers }, (_, index) => {
          const y = top + index * gap;
          const flaggedLayer = index === flagged;
          return (
            <g key={index} className={flaggedLayer ? "container-flag" : undefined}>
              <path
                d={`M14 ${y} 32 ${y - 6} 50 ${y} 32 ${y + 6}Z`}
                fill={flaggedLayer ? "rgba(224,181,106,0.22)" : "rgba(193,157,103,0.08)"}
                stroke={flaggedLayer ? `url(#${brass})` : "currentColor"}
                strokeWidth={flaggedLayer ? 1.8 : 1.35}
                strokeLinejoin="round"
              />
            </g>
          );
        })}
        <g className="container-lock">
          <rect
            x="27.4"
            y={top + flagged * gap - 1.4}
            width="9.2"
            height="6.8"
            rx="0.8"
            fill="#171412"
            stroke={`url(#${brass})`}
            strokeWidth="1.45"
          />
          <path
            className="container-shackle"
            d={`M29.3 ${top + flagged * gap - 1.4}v-1.8a2.7 2.7 0 0 1 5.4 0v1.8`}
            fill="none"
            stroke={`url(#${brass})`}
            strokeWidth="1.4"
            strokeLinecap="round"
          />
        </g>
      </g>
      <path className="container-beam" d="M11 18h42" stroke={`url(#${brass})`} strokeWidth="1.7" strokeLinecap="round" />
    </>
  );
}

function KubernetesScene({ seed, brass }: SceneProps) {
  const gateX = seed % 2 === 0 ? 50 : 14;
  const pods = [
    { x: 12, y: 46 },
    { x: 26.5, y: 49.5 },
    { x: 41, y: 46 },
  ];
  const denied = seed % 3;

  return (
    <>
      <g className="layer-mid k8s-wheel">
        <circle cx="32" cy="24" r="14.5" {...heavy} stroke={`url(#${brass})`} />
        <circle cx="32" cy="24" r="3.6" {...mid} />
        <path
          d="M32 9.8v6M32 32.2v6M17.8 24h6M40.2 24h6M21.6 13.6l4.2 4.2M38.2 30.2l4.2 4.2M42.4 13.6l-4.2 4.2M25.8 30.2l-4.2 4.2"
          {...mid}
        />
      </g>
      <g className="layer-front">
        {pods.map((pod, index) => (
          <rect
            key={index}
            className={`k8s-pod k8s-pod-${index}`}
            x={pod.x}
            y={pod.y}
            width="9.2"
            height="7"
            rx="0.9"
            fill={index === denied ? "rgba(224,181,106,0.24)" : "rgba(193,157,103,0.1)"}
            stroke="currentColor"
            strokeWidth="1.25"
          />
        ))}
        <g className="k8s-gate">
          <path d={`M${gateX} 40v16`} stroke={`url(#${brass})`} strokeWidth="2" strokeLinecap="round" />
          <path d={`M${gateX - 3.4} 43.2h6.8M${gateX - 3.4} 53h6.8`} {...mid} />
        </g>
        <path
          className="k8s-deny"
          d={`M${pods[denied].x + 1.6} ${pods[denied].y + 1.5}l6 4M${pods[denied].x + 7.6} ${pods[denied].y + 1.5}l-6 4`}
          stroke={`url(#${brass})`}
          strokeWidth="1.4"
          strokeLinecap="round"
        />
      </g>
    </>
  );
}

function CloudScene({ seed, brass }: SceneProps) {
  const keyLeft = seed % 2 === 0;
  const nodes = [
    { x: 16, y: 46 },
    { x: 32, y: 51 },
    { x: 48, y: 45 },
  ];

  return (
    <>
      <g className="layer-mid">
        <path
          d="M18 32.5h27.2a7 7 0 0 0 .2-13.9 9.6 9.6 0 0 0-18.4-1.8A6.8 6.8 0 0 0 18 32.5Z"
          fill="rgba(193,157,103,0.08)"
          {...heavy}
          stroke={`url(#${brass})`}
        />
      </g>
      <g className="layer-front">
        <g className="cloud-key" transform={keyLeft ? "translate(0 1)" : "translate(30 1)"}>
          <circle cx="15.5" cy="38.2" r="2.7" {...mid} />
          <path d="M18.1 38.2h8.4M23.6 38.2v2.6M26.2 38.2v1.8" {...mid} />
        </g>
        <path
          className="cloud-path"
          d={`M${nodes[0].x} ${nodes[0].y} ${nodes[1].x} ${nodes[1].y} ${nodes[2].x} ${nodes[2].y}`}
          fill="none"
          stroke={`url(#${brass})`}
          strokeWidth="1.55"
          strokeLinecap="round"
        />
        {nodes.map((node, index) => (
          <circle
            key={index}
            className={`cloud-node cloud-node-${index}`}
            cx={node.x}
            cy={node.y}
            r="3"
            fill="#171412"
            stroke="currentColor"
            strokeWidth="1.35"
          />
        ))}
        <path
          className="cloud-cut"
          d="M28.6 45.4 35.4 52.2M35.4 45.4 28.6 52.2"
          stroke={`url(#${brass})`}
          strokeWidth="1.55"
          strokeLinecap="round"
        />
      </g>
    </>
  );
}

function NetworkScene({ seed, brass }: SceneProps) {
  const lanes = [20, 32, 44];
  const dropped = seed % 3;

  return (
    <>
      <g className="layer-mid" opacity="0.85">
        {lanes.map((y) => (
          <path key={y} d={`M10 ${y}h30`} {...hair} />
        ))}
      </g>
      <g className="layer-front">
        <path d="M44 14v36" stroke={`url(#${brass})`} strokeWidth="2.1" strokeLinecap="round" />
        <path d="M40.6 16.5h6.8M40.6 47.5h6.8" {...mid} />
        <rect x="47.2" y="26.5" width="7.4" height="11" rx="0.7" fill="#171412" stroke="currentColor" strokeWidth="1.3" />
        {lanes.map((y, index) => (
          <g key={y} className={`net-packet net-packet-${index} ${index === dropped ? "is-dropped" : ""}`}>
            <path
              d={`M12 ${y}l3.8-2.6 3.8 2.6-3.8 2.6Z`}
              fill={index === dropped ? "rgba(224,181,106,0.35)" : "rgba(193,157,103,0.45)"}
              stroke={`url(#${brass})`}
              strokeWidth="1.05"
            />
          </g>
        ))}
        <path
          className="net-drop"
          d={`M35.5 ${lanes[dropped] - 3} 41 ${lanes[dropped] + 3}M41 ${lanes[dropped] - 3} 35.5 ${lanes[dropped] + 3}`}
          stroke={`url(#${brass})`}
          strokeWidth="1.45"
          strokeLinecap="round"
        />
      </g>
    </>
  );
}

function AgentScene({ seed, brass }: SceneProps) {
  const shieldRight = seed % 2 === 0;
  const shieldX = shieldRight ? 46 : 18;

  return (
    <>
      <g className="layer-mid">
        <rect x="9" y="11" width="46" height="42" rx="1.4" {...mid} opacity="0.9" />
        <path d="M9 18h46" {...hair} opacity="0.7" />
      </g>
      <g className="layer-front">
        <circle className="agent-core" cx="22" cy="36" r="5" fill="rgba(224,181,106,0.2)" stroke={`url(#${brass})`} strokeWidth="1.7" />
        <circle cx="22" cy="36" r="1.8" fill="currentColor" />
        <path className="agent-call agent-call-a" d="M27.2 33.4 38.5 26.5" stroke={`url(#${brass})`} strokeWidth="1.45" strokeLinecap="round" />
        <path className="agent-call agent-call-b" d="M27.4 38.4 39.5 42.2" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" />
        <path
          className="agent-shield"
          d={`M${shieldX} 24.2 ${shieldX + 8} 27.2v7c0 5-3.2 8.2-8 9.8-4.8-1.6-8-4.8-8-9.8v-7Z`}
          fill="rgba(23,20,18,0.72)"
          stroke={`url(#${brass})`}
          strokeWidth="1.55"
          strokeLinejoin="round"
        />
      </g>
    </>
  );
}

function LockScene({ seed, brass }: SceneProps) {
  const fromLeft = seed % 2 === 0;

  return (
    <>
      <g className="layer-mid">
        <rect x="12" y="10" width="40" height="44" rx="1.2" {...heavy} />
        <path d="M12 18h40" {...hair} opacity="0.7" />
      </g>
      <g className="layer-front">
        <rect x="25.2" y="28.5" width="13.6" height="11" rx="1" fill="#171412" stroke={`url(#${brass})`} strokeWidth="1.6" />
        <path
          className="lock-shackle"
          d="M27.8 28.5v-3.2a4.2 4.2 0 0 1 8.4 0v3.2"
          fill="none"
          stroke={`url(#${brass})`}
          strokeWidth="1.55"
          strokeLinecap="round"
        />
        <circle cx="32" cy="33.6" r="1.3" fill="currentColor" />
        <g className={`lock-request ${fromLeft ? "from-left" : "from-right"}`}>
          <path d={fromLeft ? "M15 48h12" : "M37 48h12"} stroke={`url(#${brass})`} strokeWidth="1.5" strokeLinecap="round" />
          <path
            d={fromLeft ? "M24.2 45.4 28.4 48l-4.2 2.6" : "M39.8 45.4 35.6 48l4.2 2.6"}
            fill="none"
            stroke="currentColor"
            strokeWidth="1.35"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </g>
        <path className="lock-stop" d="M32 42v10" stroke={`url(#${brass})`} strokeWidth="1.9" strokeLinecap="round" />
      </g>
    </>
  );
}

function SecurityScene({ seed, brass, kind }: SceneProps & { kind: "shield" | "scan" | "terminal" }) {
  const finding = 1 + (seed % 3);
  const lines = [24, 30.5, 37, 43.5, 50];

  return (
    <>
      <g className="layer-mid">
        <rect x="11" y="10" width="42" height="44" rx="1.2" fill="rgba(23,20,18,0.45)" stroke="currentColor" strokeWidth="1.45" />
        <path d="M11 18h42" {...hair} />
        {kind === "terminal" ? <path d="M15.5 12.6 19.4 14.8 15.5 17" {...mid} /> : null}
        {kind === "scan" ? <circle cx="46.8" cy="14.2" r="2.3" {...mid} /> : null}
        {kind === "shield" ? (
          <path d="M46.4 11.6 50.2 13v2.6c0 2-1.3 3.3-3.8 4.1-2.5-.8-3.8-2.1-3.8-4.1V13Z" {...mid} stroke={`url(#${brass})`} />
        ) : null}
      </g>
      <g className="layer-front security-scroll">
        {lines.map((y, index) => (
          <path
            key={y}
            className={index === finding ? "security-finding" : "security-line"}
            d={`M17 ${y}h${index === finding ? 26 : 18 + ((seed + index) % 8)}`}
            stroke={index === finding ? `url(#${brass})` : "currentColor"}
            strokeWidth={index === finding ? 1.8 : 1.15}
            strokeLinecap="round"
            opacity={index === finding ? 1 : 0.78}
          />
        ))}
      </g>
      <path
        className="security-trace"
        d={`M40 ${lines[finding]} C49 ${lines[finding] - 1}, 51 22, 46.4 16.2`}
        fill="none"
        stroke={`url(#${brass})`}
        strokeWidth="1.3"
        strokeLinecap="round"
      />
      <path className="security-beam" d="M13 26h38" stroke={`url(#${brass})`} strokeWidth="1.45" strokeLinecap="round" />
    </>
  );
}
