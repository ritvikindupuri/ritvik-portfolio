import type { ProjectIconId } from "@/lib/projectIcon";
import { Beat, DrawPath, IconSvg, ink, type IconMotion } from "@/components/projectIcons/motion";
import type { ReactNode } from "react";

type IconProps = IconMotion;

function Frame({ children }: { children: ReactNode }) {
  return <IconSvg>{children}</IconSvg>;
}

export function FalcoTriageIcon(props: IconProps) {
  return (
    <Frame>
      <DrawPath play={props.play} d="M10 30c0-8 5-14 14-14s14 6 14 14" />
      <DrawPath play={props.play} delay={0.08} d="M16 30h16" />
      <DrawPath play={props.play} delay={0.12} d="M24 16V10" />
      <Beat {...props} hoverMotion={{ y: [0, -2, 0] }} idleMotion={{ rotate: [0, -8, 0] }}>
        <path d="M20 34h8l-1.5 5h-5Z" {...ink} />
        <circle cx="24" cy="30" r="1.4" fill="currentColor" />
      </Beat>
    </Frame>
  );
}

export function GlyphBreakerIcon(props: IconProps) {
  return (
    <Frame>
      <DrawPath play={props.play} d="M14 14h8M14 14v20M14 34h8" />
      <DrawPath play={props.play} delay={0.08} d="M34 14h-8M34 14v20M34 34h-8" />
      <Beat {...props} hoverMotion={{ x: [0, 2, -1, 0] }} idleMotion={{ rotate: [0, 6, 0] }}>
        <path d="M22 18 26 24 22 30" {...ink} />
        <path d="M27 20.5 24.5 24 27 27.5" {...ink} />
      </Beat>
    </Frame>
  );
}

export function ContainerLabIcon(props: IconProps) {
  return (
    <Frame>
      <DrawPath play={props.play} d="M10 16 24 10l14 6v16l-14 6-14-6Z" />
      <DrawPath play={props.play} delay={0.08} d="M10 16l14 6 14-6M24 22v16" />
      <Beat {...props} hoverMotion={{ x: [0, 2, 0] }} idleMotion={{ y: [0, -1.5, 0] }}>
        <path d="M16 28h6" {...ink} />
        <path d="M28 26.5 31.5 29 28 31.5" {...ink} />
      </Beat>
    </Frame>
  );
}

export function ContainmentIcon(props: IconProps) {
  return (
    <Frame>
      <DrawPath play={props.play} d="M11 13h26v22H11Z" />
      <DrawPath play={props.play} delay={0.08} d="M28 13v22" />
      <Beat {...props} hoverMotion={{ x: [0, 3, 0, 0] }} idleMotion={{ x: [0, 2, 0] }}>
        <path d="M15 24h9" {...ink} />
        <path d="M21 21.2 24.5 24 21 26.8" {...ink} />
      </Beat>
    </Frame>
  );
}

export function CloudPilotIcon(props: IconProps) {
  return (
    <Frame>
      <DrawPath play={props.play} d="M12 26h22a5.2 5.2 0 0 0 .2-10.4 7.4 7.4 0 0 0-14.2-1.5A4.8 4.8 0 0 0 12 26Z" />
      <Beat {...props} hoverMotion={{ x: [0, 3, 0] }} idleMotion={{ x: [0, 2, 0] }}>
        <path d="M14 35h16" {...ink} />
        <path d="M26 31.5 31.5 35 26 38.5" {...ink} />
      </Beat>
    </Frame>
  );
}

export function ThreatLensIcon(props: IconProps) {
  return (
    <Frame>
      <DrawPath play={props.play} d="M24 12a10 10 0 1 1 0 20 10 10 0 0 1 0-20Z" />
      <DrawPath play={props.play} delay={0.08} d="M24 16v4M24 28v4M16 24h4M28 24h4" />
      <Beat {...props} hoverMotion={{ scale: [1, 1.08, 1] }} idleMotion={{ rotate: [0, 12, 0] }}>
        <circle cx="24" cy="24" r="3.2" {...ink} />
        <path d="M31 31.5 36 36.5" {...ink} />
      </Beat>
    </Frame>
  );
}

export function BlastlineIcon(props: IconProps) {
  return (
    <Frame>
      <DrawPath play={props.play} d="M12 22h22a5 5 0 0 0 .2-10 7.2 7.2 0 0 0-13.8-1.4A4.6 4.6 0 0 0 12 22Z" />
      <Beat {...props} hoverMotion={{ scale: [1, 1.12, 1] }} idleMotion={{ y: [0, 1.5, 0] }}>
        <path d="M24 26v5" {...ink} />
        <path d="M18 28.5 15 34" {...ink} />
        <path d="M30 28.5 33 34" {...ink} />
        <path d="M20 36.5 24 33l4 3.5" {...ink} />
      </Beat>
    </Frame>
  );
}

export function ScryIcon(props: IconProps) {
  return (
    <Frame>
      <DrawPath play={props.play} d="M10 14h28v18H10Z" />
      <DrawPath play={props.play} delay={0.08} d="M18 36h12" />
      <Beat {...props} hoverMotion={{ scaleY: [1, 0.2, 1] }} idleMotion={{ scale: [1, 1.08, 1] }}>
        <path d="M16 23c2.4-3 5.2-4.5 8-4.5s5.6 1.5 8 4.5c-2.4 3-5.2 4.5-8 4.5s-5.6-1.5-8-4.5Z" {...ink} />
        <circle cx="24" cy="23" r="1.7" fill="currentColor" />
      </Beat>
    </Frame>
  );
}

export function RuleProofIcon(props: IconProps) {
  return (
    <Frame>
      <DrawPath play={props.play} d="M12 12h18v24H12Z" />
      <DrawPath play={props.play} delay={0.06} d="M16 18h10M16 24h10M16 30h7" />
      <Beat {...props} hoverMotion={{ scale: [1, 1.15, 1] }} idleMotion={{ y: [0, -1.5, 0] }}>
        <path d="M28 28.5 31 31.5 37 24.5" {...ink} />
      </Beat>
    </Frame>
  );
}

export function CloudStrikeIcon(props: IconProps) {
  return (
    <Frame>
      <DrawPath play={props.play} d="M12 24h22a5 5 0 0 0 .2-10 7.2 7.2 0 0 0-13.8-1.4A4.6 4.6 0 0 0 12 24Z" />
      <Beat {...props} hoverMotion={{ y: [0, 2, 0] }} idleMotion={{ scale: [1, 1.08, 1] }}>
        <path d="M26 27 20 35h6l-2 7 8-10h-6l2-5Z" {...ink} />
      </Beat>
    </Frame>
  );
}

export function BuildBreakerIcon(props: IconProps) {
  return (
    <Frame>
      <DrawPath play={props.play} d="M12 30 24 24l12 6-12 6Z" />
      <DrawPath play={props.play} delay={0.06} d="M12 23 24 17l12 6-12 6Z" />
      <Beat {...props} hoverMotion={{ y: [0, -2, 1, 0] }} idleMotion={{ rotate: [0, -4, 0] }}>
        <path d="M12 16 24 10l12 6-12 6Z" {...ink} />
        <path d="M22 12.5 26 16" {...ink} />
      </Beat>
    </Frame>
  );
}

export function OriginTraceIcon(props: IconProps) {
  return (
    <Frame>
      <DrawPath play={props.play} d="M8 11h14l5 5v21H8Z" />
      <DrawPath play={props.play} delay={0.06} d="M22 11v5h5" />
      <DrawPath play={props.play} delay={0.1} d="M12 23h9M12 28h7" />
      <Beat {...props} hoverMotion={{ x: [0, -3, 0] }} idleMotion={{ x: [0, -2, 0] }}>
        <circle cx="38" cy="16" r="3.2" {...ink} />
        <path d="M38 19.5v4" {...ink} />
        <path d="M36 30c-6 1-9-2-12-7" {...ink} />
        <path d="M22.5 24.5 24 21.5l3 1.2" {...ink} />
      </Beat>
    </Frame>
  );
}

export function ShellReachIcon(props: IconProps) {
  return (
    <Frame>
      <DrawPath play={props.play} d="M11 14h26v22H11Z" />
      <DrawPath play={props.play} delay={0.06} d="M11 19h26" />
      <Beat {...props} hoverMotion={{ x: [0, 4, 2, 0] }} idleMotion={{ x: [0, 2, 0] }}>
        <path d="M16 28h12" {...ink} />
        <path d="M25 25.5 29 28l-4 2.5" {...ink} />
      </Beat>
    </Frame>
  );
}

export function DigestWatchIcon(props: IconProps) {
  return (
    <Frame>
      <DrawPath play={props.play} d="M16 18c0-5 3.2-8 8-8s8 3 8 8" />
      <DrawPath play={props.play} delay={0.05} d="M14 24c0-7 4-11 10-11s10 4 10 11" />
      <DrawPath play={props.play} delay={0.1} d="M18 24c0-4 2.4-6.5 6-6.5s6 2.5 6 6.5v4" />
      <Beat {...props} hoverMotion={{ scaleY: [1, 0.15, 1] }} idleMotion={{ x: [0, 1.5, 0] }}>
        <path d="M15 34c2.6-3.2 5.6-4.8 9-4.8s6.4 1.6 9 4.8c-2.6 3.2-5.6 4.8-9 4.8s-6.4-1.6-9-4.8Z" {...ink} />
        <circle cx="24" cy="34" r="1.6" fill="currentColor" />
      </Beat>
    </Frame>
  );
}

export function WiresharkMcpIcon(props: IconProps) {
  return (
    <Frame>
      <DrawPath play={props.play} d="M10 15h8l3 3-3 3h-8l-3-3Z" />
      <DrawPath play={props.play} delay={0.06} d="M10 27h8l3 3-3 3h-8l-3-3Z" />
      <Beat {...props} hoverMotion={{ x: [0, 2, 0], y: [0, 2, 0] }} idleMotion={{ rotate: [0, 10, 0] }}>
        <circle cx="31" cy="29" r="6" {...ink} />
        <path d="M35.2 33.2 40 38" {...ink} />
      </Beat>
    </Frame>
  );
}

export function AgentStrikeIcon(props: IconProps) {
  return (
    <Frame>
      <DrawPath play={props.play} d="M24 10v6M24 32v6M10 24h6M32 24h6" />
      <circle cx="24" cy="24" r="7" {...ink} />
      <Beat {...props} hoverMotion={{ scale: [1, 1.2, 1] }} idleMotion={{ rotate: [0, 20, 0] }}>
        <circle cx="24" cy="24" r="2" fill="currentColor" />
        <path d="M30 16 34 12" {...ink} />
      </Beat>
    </Frame>
  );
}

export function PacketSentryIcon(props: IconProps) {
  return (
    <Frame>
      <DrawPath play={props.play} d="M14 30 24 24l10 6-10 6Z" />
      <Beat {...props} hoverMotion={{ scaleY: [1, 0.2, 1] }} idleMotion={{ y: [0, -1.5, 0] }}>
        <path d="M13 16c3.2-4 7-6 11-6s7.8 2 11 6c-3.2 4-7 6-11 6s-7.8-2-11-6Z" {...ink} />
        <circle cx="24" cy="16" r="2" fill="currentColor" />
      </Beat>
    </Frame>
  );
}

export function K8AdmissionIcon(props: IconProps) {
  return (
    <Frame>
      <circle cx="18" cy="24" r="8" {...ink} />
      <DrawPath play={props.play} delay={0.08} d="M18 16.5v3M18 28.5v3M10.5 24h3M22.5 24h3" />
      <DrawPath play={props.play} delay={0.12} d="M34 14v20" />
      <Beat {...props} hoverMotion={{ x: [0, 3, 0, 0] }} idleMotion={{ x: [0, 2, 0] }}>
        <rect x="26" y="20" width="6" height="8" rx="1" {...ink} />
      </Beat>
    </Frame>
  );
}

export function DeflectraIcon(props: IconProps) {
  return (
    <Frame>
      <DrawPath play={props.play} d="M24 9 36 13.5v9.2c0 7.2-4.8 12-12 14.3-7.2-2.3-12-7.1-12-14.3v-9.2Z" />
      <Beat {...props} hoverMotion={{ x: [0, 5, -2, 0] }} idleMotion={{ x: [0, 2, 0] }}>
        <path d="M6 24h11" {...ink} />
        <path d="M13.5 20.5 18 24l-4.5 3.5" {...ink} />
      </Beat>
    </Frame>
  );
}

export function EscapeArmedIcon(props: IconProps) {
  return (
    <Frame>
      <DrawPath play={props.play} d="M12 18h20v18H12Z" />
      <DrawPath play={props.play} delay={0.06} d="M12 23h20" />
      <DrawPath play={props.play} delay={0.1} d="M34 12v10" />
      <Beat {...props} hoverMotion={{ y: [0, -4, -1, 0] }} idleMotion={{ y: [0, -2, 0] }}>
        <path d="M22 30V16" {...ink} />
        <path d="M19 19.5 22 16l3 3.5" {...ink} />
      </Beat>
    </Frame>
  );
}

export function AgentPotIcon(props: IconProps) {
  return (
    <Frame>
      <DrawPath play={props.play} d="M16 20h16l-2 16H18Z" />
      <DrawPath play={props.play} delay={0.06} d="M14 20h20" />
      <Beat {...props} hoverMotion={{ y: [0, 3, 0] }} idleMotion={{ y: [0, 1.5, 0] }}>
        <circle cx="24" cy="12" r="3" {...ink} />
        <path d="M24 15v3" {...ink} />
      </Beat>
    </Frame>
  );
}

export function PulseIcon(props: IconProps) {
  return (
    <Frame>
      <DrawPath play={props.play} d="M8 26h7l3-8 5 16 4-10 3 4h10" />
      <Beat {...props} hoverMotion={{ scaleY: [1, 1.25, 1] }} idleMotion={{ opacity: [1, 0.45, 1] }}>
        <circle cx="38" cy="26" r="2" {...ink} />
      </Beat>
    </Frame>
  );
}

export function SecboxIcon(props: IconProps) {
  return (
    <Frame>
      <DrawPath play={props.play} d="M10 16h20v20H10Z" />
      <DrawPath play={props.play} delay={0.06} d="M10 22h20" />
      <DrawPath play={props.play} delay={0.1} d="M15 28h8" />
      <Beat {...props} hoverMotion={{ y: [0, -2, 0] }} idleMotion={{ rotate: [0, 10, 0] }}>
        <circle cx="32" cy="30" r="5" {...ink} />
        <path d="M35.5 33.5 40 38" {...ink} />
      </Beat>
    </Frame>
  );
}

export function BotJailIcon(props: IconProps) {
  return (
    <Frame>
      <DrawPath play={props.play} d="M12 12v24M20 12v24M28 12v24M36 12v24" />
      <DrawPath play={props.play} delay={0.08} d="M10 12h28M10 36h28" />
      <Beat {...props} hoverMotion={{ x: [0, 2, -2, 0] }} idleMotion={{ y: [0, -1.5, 0] }}>
        <circle cx="24" cy="22" r="3.2" {...ink} />
        <path d="M19 30c1.4-2.4 3-3.4 5-3.4s3.6 1 5 3.4" {...ink} />
      </Beat>
    </Frame>
  );
}

export function TraceveilIcon(props: IconProps) {
  return (
    <Frame>
      <DrawPath play={props.play} d="M12 14h8v8h-8ZM28 14h8v8h-8ZM20 30h8v8h-8Z" />
      <DrawPath play={props.play} delay={0.08} d="M20 18h8M16 22v8h4M32 22v8h-4" />
      <Beat {...props} hoverMotion={{ scale: [1, 1.12, 1] }} idleMotion={{ y: [0, 1.5, 0] }}>
        <path d="M22.4 34.2 23.8 35.6 26.4 32.6" {...ink} />
      </Beat>
    </Frame>
  );
}

export function LiveCveIcon(props: IconProps) {
  return (
    <Frame>
      <DrawPath play={props.play} d="M11 15h22v20H11Z" />
      <DrawPath play={props.play} delay={0.06} d="M11 21h22" />
      <DrawPath play={props.play} delay={0.1} d="M16 28h8" />
      <Beat {...props} hoverMotion={{ scale: [1, 1.2, 1] }} idleMotion={{ opacity: [1, 0.4, 1] }}>
        <circle cx="30" cy="28" r="3" {...ink} />
        <path d="M30 26.4v3.2M28.4 28h3.2" {...ink} />
      </Beat>
    </Frame>
  );
}

export function ResilienceOpsIcon(props: IconProps) {
  return (
    <Frame>
      <DrawPath play={props.play} d="M10 18h10v12H10ZM28 18h10v12H28Z" />
      <Beat {...props} hoverMotion={{ rotate: [0, -25, 0] }} idleMotion={{ rotate: [0, 12, 0] }}>
        <path d="M20 24h8" {...ink} />
        <path d="M25 21.2 28.4 24 25 26.8" {...ink} />
        <path d="M30 14a8 8 0 0 1 2 8" {...ink} />
      </Beat>
    </Frame>
  );
}

export function EgressGateIcon(props: IconProps) {
  return (
    <Frame>
      <DrawPath play={props.play} d="M30 12v24" />
      <DrawPath play={props.play} delay={0.06} d="M30 12h6M30 36h6" />
      <Beat {...props} hoverMotion={{ x: [0, 5, 2, 0] }} idleMotion={{ x: [0, 3, 0] }}>
        <path d="M10 24h14" {...ink} />
        <path d="M20.5 20.8 25 24l-4.5 3.2" {...ink} />
      </Beat>
    </Frame>
  );
}

export function WeightTriageIcon(props: IconProps) {
  return (
    <Frame>
      <DrawPath play={props.play} d="M13 15 24 10l11 5v16l-11 5-11-5Z" />
      <DrawPath play={props.play} delay={0.08} d="M13 15l11 5 11-5M24 20v16" />
      <Beat {...props} hoverMotion={{ y: [0, 6, 0] }} idleMotion={{ y: [0, 3, 0] }}>
        <path d="M10 24h28" {...ink} />
      </Beat>
    </Frame>
  );
}

export function PatchGapIcon(props: IconProps) {
  return (
    <Frame>
      <DrawPath play={props.play} d="M8 24h10M30 24h10" />
      <DrawPath play={props.play} delay={0.06} d="M8 18v12M40 18v12" />
      <Beat {...props} hoverMotion={{ scaleX: [1, 1.08, 1] }} idleMotion={{ y: [0, -1.5, 0] }}>
        <rect x="16" y="19" width="16" height="10" rx="2" {...ink} />
        <path d="M20 24h8" {...ink} />
      </Beat>
    </Frame>
  );
}

export function CoreOpsIcon(props: IconProps) {
  return (
    <Frame>
      <DrawPath play={props.play} d="M11 12h26v24H11Z" />
      <DrawPath play={props.play} delay={0.06} d="M11 18h26" />
      <circle cx="15" cy="15" r="0.9" fill="currentColor" />
      <Beat {...props} hoverMotion={{ scaleY: [1, 1.2, 1] }} idleMotion={{ x: [0, 1.5, 0] }}>
        <path d="M15 28h5l2.5-6 4 12 2.5-6H33" {...ink} />
      </Beat>
    </Frame>
  );
}

export function ForkGuardIcon(props: IconProps) {
  return (
    <Frame>
      <DrawPath play={props.play} d="M15 11v8c0 4 3 6 9 6" />
      <DrawPath play={props.play} delay={0.06} d="M33 11v8c0 4-3 6-9 6v5" />
      <circle cx="15" cy="11" r="2.3" {...ink} />
      <circle cx="33" cy="11" r="2.3" {...ink} />
      <circle cx="24" cy="26" r="2.3" {...ink} />
      <Beat {...props} hoverMotion={{ y: [0, 2, 0] }} idleMotion={{ scale: [1, 1.06, 1] }}>
        <path d="M24 30 32 33v4.2c0 3-2.4 5-8 6.6-5.6-1.6-8-3.6-8-6.6V33Z" {...ink} />
      </Beat>
    </Frame>
  );
}

export function ClaimBridgeIcon(props: IconProps) {
  return (
    <Frame>
      <DrawPath play={props.play} d="M7 36c6-8 11-8 17 0M24 36c6-8 11-8 17 0" />
      <DrawPath play={props.play} delay={0.06} d="M7 36h34" />
      <circle cx="36" cy="14" r="6.2" {...ink} />
      <DrawPath play={props.play} delay={0.1} d="M36 8.4v2M36 17.6v2M30.4 14h2M39.6 14h2" />
      <circle cx="36" cy="14" r="1.3" fill="currentColor" />
      <Beat {...props} hoverMotion={{ x: [0, 4, 0] }} idleMotion={{ x: [0, 2, 0] }}>
        <rect x="6" y="10" width="13" height="11" rx="1.2" {...ink} />
        <circle cx="10.4" cy="14.4" r="1.6" {...ink} />
        <path d="M13.6 13.4h3.4M13.6 16.6h2.6" {...ink} />
      </Beat>
    </Frame>
  );
}

export function AssumeBoundIcon(props: IconProps) {
  return (
    <Frame>
      <DrawPath play={props.play} d="M14 24a6 6 0 1 1 0.1 0" />
      <DrawPath play={props.play} delay={0.06} d="M20 24h14M30 24v4M34 24v3" />
      <Beat {...props} hoverMotion={{ rotate: [0, 20, 0] }} idleMotion={{ rotate: [0, 10, 0] }}>
        <circle cx="24" cy="24" r="14" {...ink} />
      </Beat>
    </Frame>
  );
}

export function DomVaultIcon(props: IconProps) {
  return (
    <Frame>
      <DrawPath play={props.play} d="M9 14h30v22H9Z" />
      <DrawPath play={props.play} delay={0.06} d="M9 19h30" />
      <circle cx="13" cy="16.5" r="0.8" fill="currentColor" />
      <circle cx="16.5" cy="16.5" r="0.8" fill="currentColor" />
      <Beat {...props} hoverMotion={{ y: [0, 1.5, 0] }} idleMotion={{ rotate: [0, -8, 0] }}>
        <rect x="19" y="25" width="10" height="8" rx="1" {...ink} />
        <path d="M21.2 25v-2.2a2.8 2.8 0 0 1 5.6 0V25" {...ink} />
      </Beat>
    </Frame>
  );
}

export function CloudDfirIcon(props: IconProps) {
  return (
    <Frame>
      <DrawPath play={props.play} d="M10 14h18v20H10Z" />
      <DrawPath play={props.play} delay={0.06} d="M14 20h10M14 25h7" />
      <Beat {...props} hoverMotion={{ y: [0, -2, 0] }} idleMotion={{ rotate: [0, 8, 0] }}>
        <path d="M26 26h12v12H26Z" {...ink} />
        <path d="M29 30h6M29 34h4" {...ink} />
      </Beat>
    </Frame>
  );
}

export function StrataIcon(props: IconProps) {
  return (
    <Frame>
      <DrawPath play={props.play} d="M10 14h20M10 21h20M10 28h14M10 35h18" />
      <Beat {...props} hoverMotion={{ y: [0, -2, 0] }} idleMotion={{ scale: [1, 1.08, 1] }}>
        <path d="M36 12v9" {...ink} />
        <circle cx="36" cy="25.5" r="1.4" fill="currentColor" />
      </Beat>
    </Frame>
  );
}

export function CirrusIcon(props: IconProps) {
  return (
    <Frame>
      <DrawPath play={props.play} d="M13 26h20a5 5 0 0 0 .2-10 7 7 0 0 0-13.4-1.4A4.6 4.6 0 0 0 13 26Z" />
      <Beat {...props} hoverMotion={{ y: [0, 1.5, 0] }} idleMotion={{ rotate: [0, -6, 0] }}>
        <rect x="19" y="29" width="10" height="8" rx="1" {...ink} />
        <path d="M21.2 29v-2a2.8 2.8 0 0 1 5.6 0V29" {...ink} />
      </Beat>
    </Frame>
  );
}

export function KarmaIcon(props: IconProps) {
  return (
    <Frame>
      <circle cx="18" cy="22" r="8" {...ink} />
      <DrawPath play={props.play} d="M18 14.5v3M18 26.5v3M10.5 22h3M22.5 22h3" />
      <Beat {...props} hoverMotion={{ rotate: [0, 16, 0] }} idleMotion={{ y: [0, -1.5, 0] }}>
        <path d="M30 28h8" {...ink} />
        <path d="M34 24v8" {...ink} />
        <path d="M31.5 32.5 34 35l4-5" {...ink} />
      </Beat>
    </Frame>
  );
}

export function SpectraIcon(props: IconProps) {
  return (
    <Frame>
      <DrawPath play={props.play} d="M24 10a14 14 0 1 1 0 28 14 14 0 0 1 0-28Z" />
      <DrawPath play={props.play} delay={0.08} d="M24 16a8 8 0 1 1 0 16 8 8 0 0 1 0-16Z" />
      <Beat {...props} hoverMotion={{ rotate: [0, 28, 0] }} idleMotion={{ rotate: [0, 16, 0] }}>
        <path d="M24 24 34 16" {...ink} />
        <circle cx="24" cy="24" r="1.6" fill="currentColor" />
      </Beat>
    </Frame>
  );
}

export function AegisIcon(props: IconProps) {
  return (
    <Frame>
      <DrawPath play={props.play} d="M12 12h16l6 6v18H12Z" />
      <DrawPath play={props.play} delay={0.06} d="M28 12v6h6" />
      <Beat {...props} hoverMotion={{ scale: [1, 1.1, 1] }} idleMotion={{ y: [0, -1.5, 0] }}>
        <path d="M24 22 30 24.2v4c0 2.8-2.2 4.6-6 5.8-3.8-1.2-6-3-6-5.8v-4Z" {...ink} />
      </Beat>
    </Frame>
  );
}

export function AetherIcon(props: IconProps) {
  return (
    <Frame>
      <DrawPath play={props.play} d="M10 14h18v20H10Z" />
      <DrawPath play={props.play} delay={0.06} d="M14 20h10M14 25h7" />
      <Beat {...props} hoverMotion={{ x: [0, 2, 0] }} idleMotion={{ y: [0, -1.5, 0] }}>
        <path d="M32 14v20" {...ink} />
        <path d="M32 14h7M32 34h7" {...ink} />
        <path d="M36.5 20v8M40.5 20v8" {...ink} />
      </Beat>
    </Frame>
  );
}

export function ChaffIcon(props: IconProps) {
  return (
    <Frame>
      <DrawPath play={props.play} d="M8 16h14M8 24h10M8 32h14" />
      <DrawPath play={props.play} delay={0.08} d="M28 12v24" />
      <Beat {...props} hoverMotion={{ x: [0, 3, 0] }} idleMotion={{ y: [0, -1.5, 0] }}>
        <circle cx="37" cy="19" r="4" {...ink} />
        <path d="M31.5 32c1.5-3.2 3.4-4.6 5.5-4.6s4 1.4 5.5 4.6" {...ink} />
      </Beat>
    </Frame>
  );
}

export function ShieldFallbackIcon(props: IconProps) {
  return (
    <Frame>
      <DrawPath play={props.play} d="M24 9 36 13.5v9.2c0 7.2-4.8 12-12 14.3-7.2-2.3-12-7.1-12-14.3v-9.2Z" />
      <Beat {...props} hoverMotion={{ scale: [1, 1.06, 1] }} idleMotion={{ y: [0, -1.5, 0] }}>
        <path d="M18 24h12" {...ink} />
      </Beat>
    </Frame>
  );
}

export function NetworkFallbackIcon(props: IconProps) {
  return (
    <Frame>
      <DrawPath play={props.play} d="M16 18 24 14l8 4M16 30l8 4 8-4M16 18v12M32 18v12" />
      <circle cx="16" cy="18" r="2.2" {...ink} />
      <circle cx="32" cy="18" r="2.2" {...ink} />
      <circle cx="16" cy="30" r="2.2" {...ink} />
      <Beat {...props} hoverMotion={{ scale: [1, 1.12, 1] }} idleMotion={{ y: [0, 1.5, 0] }}>
        <circle cx="32" cy="30" r="2.2" {...ink} />
      </Beat>
    </Frame>
  );
}

export function CloudFallbackIcon(props: IconProps) {
  return (
    <Frame>
      <DrawPath play={props.play} d="M14 30h20a5.2 5.2 0 0 0 .2-10.4 7.2 7.2 0 0 0-13.8-1.5A4.8 4.8 0 0 0 14 30Z" />
      <Beat {...props} hoverMotion={{ y: [0, -2, 0] }} idleMotion={{ y: [0, -1.5, 0] }}>
        <path d="M20 34h8" {...ink} />
      </Beat>
    </Frame>
  );
}

export function ContainerFallbackIcon(props: IconProps) {
  return (
    <Frame>
      <DrawPath play={props.play} d="M12 18 24 12l12 6v16l-12 6-12-6Z" />
      <DrawPath play={props.play} delay={0.08} d="M12 18l12 6 12-6M24 24v16" />
      <Beat {...props} hoverMotion={{ y: [0, -1.5, 0] }} idleMotion={{ y: [0, -1, 0] }}>
        <path d="M18 28h4" {...ink} />
      </Beat>
    </Frame>
  );
}

export function AgentFallbackIcon(props: IconProps) {
  return (
    <Frame>
      <DrawPath play={props.play} d="M24 16v-4M18 34h12" />
      <circle cx="24" cy="24" r="8" {...ink} />
      <Beat {...props} hoverMotion={{ scale: [1, 1.1, 1] }} idleMotion={{ y: [0, -1.5, 0] }}>
        <circle cx="21" cy="23" r="1.2" fill="currentColor" />
        <circle cx="27" cy="23" r="1.2" fill="currentColor" />
      </Beat>
    </Frame>
  );
}

export const PROJECT_ICON_ART: Record<ProjectIconId, (props: IconProps) => React.ReactNode> = {
  "falco-triage": FalcoTriageIcon,
  "glyph-breaker": GlyphBreakerIcon,
  "container-lab": ContainerLabIcon,
  containment: ContainmentIcon,
  "cloud-pilot": CloudPilotIcon,
  "threat-lens": ThreatLensIcon,
  blastline: BlastlineIcon,
  scry: ScryIcon,
  "rule-proof": RuleProofIcon,
  "cloud-strike": CloudStrikeIcon,
  "build-breaker": BuildBreakerIcon,
  "origin-trace": OriginTraceIcon,
  "shell-reach": ShellReachIcon,
  "digest-watch": DigestWatchIcon,
  "wireshark-mcp": WiresharkMcpIcon,
  "agent-strike": AgentStrikeIcon,
  "packet-sentry": PacketSentryIcon,
  "k8-admission": K8AdmissionIcon,
  deflectra: DeflectraIcon,
  "escape-armed": EscapeArmedIcon,
  "agent-pot": AgentPotIcon,
  pulse: PulseIcon,
  secbox: SecboxIcon,
  "bot-jail": BotJailIcon,
  traceveil: TraceveilIcon,
  "live-cve": LiveCveIcon,
  "resilience-ops": ResilienceOpsIcon,
  "egress-gate": EgressGateIcon,
  "weight-triage": WeightTriageIcon,
  "patch-gap": PatchGapIcon,
  "core-ops": CoreOpsIcon,
  "fork-guard": ForkGuardIcon,
  "claim-bridge": ClaimBridgeIcon,
  "assume-bound": AssumeBoundIcon,
  "dom-vault": DomVaultIcon,
  "cloud-dfir": CloudDfirIcon,
  strata: StrataIcon,
  cirrus: CirrusIcon,
  karma: KarmaIcon,
  spectra: SpectraIcon,
  aegis: AegisIcon,
  aether: AetherIcon,
  chaff: ChaffIcon,
  shield: ShieldFallbackIcon,
  network: NetworkFallbackIcon,
  cloud: CloudFallbackIcon,
  container: ContainerFallbackIcon,
  agent: AgentFallbackIcon,
};
