import type { ProjectIconId } from "@/lib/projectIcon";
import { Beat, DrawPath, IconSvg, Loop, ink, type IconMotion } from "@/components/projectIcons/motion";
import type { ReactNode } from "react";

type IconProps = IconMotion;

const wash = { fill: "currentColor", fillOpacity: 0.16, stroke: "none" } as const;
const washStrong = { fill: "currentColor", fillOpacity: 0.28, stroke: "none" } as const;
const fine = { ...ink, strokeWidth: 1.6 } as const;

function Frame({ children }: { children: ReactNode }) {
  return <IconSvg>{children}</IconSvg>;
}

function AgentBot({
  x,
  y,
  w,
  h,
}: {
  x: number;
  y: number;
  w: number;
  h: number;
}) {
  const cx = x + w / 2;
  const eyeY = y + h * 0.52;
  const eyeSpread = w * 0.2;
  const antenna = Math.max(3.2, h * 0.38);
  return (
    <g>
      <path d={`M${cx} ${y}v-${antenna}`} {...ink} />
      <path d={`M${cx - w * 0.18} ${y - antenna}h${w * 0.36}`} {...ink} />
      <rect x={x} y={y} width={w} height={h} rx={Math.min(2.4, w * 0.22)} {...ink} />
      <circle cx={cx - eyeSpread} cy={eyeY} r={Math.max(0.85, w * 0.07)} fill="currentColor" />
      <circle cx={cx + eyeSpread} cy={eyeY} r={Math.max(0.85, w * 0.07)} fill="currentColor" />
    </g>
  );
}

export function FalcoTriageIcon(props: IconProps) {
  return (
    <Frame>
      <path d="M18.2 8.2 24 5.2 29.8 8.2v6.2L24 17.4 18.2 14.4Z" {...wash} />
      <DrawPath play={props.play} strokeWidth={1.6} d="M18.2 8.2 24 5.2 29.8 8.2v6.2L24 17.4 18.2 14.4Z" />
      <DrawPath play={props.play} strokeWidth={1.6} delay={0.05} d="M18.2 8.2 24 11.2 29.8 8.2M24 11.2v6.2" />
      <DrawPath play={props.play} strokeWidth={1.6} delay={0.08} d="M24 17.4v3.2" />
      <path d="M14.2 20.6h19.6L28 29.2v2.6h-8v-2.6Z" {...wash} />
      <DrawPath play={props.play} strokeWidth={1.6} delay={0.1} d="M14.2 20.6h19.6L28 29.2v2.6h-8v-2.6Z" />
      <DrawPath play={props.play} strokeWidth={1.6} delay={0.12} d="M24 31.8v1.5" />
      <Loop
        {...props}
        times={[0, 0.16, 0.32, 0.46, 0.7, 1]}
        animate={{ opacity: [1, 0.4, 0, 0, 0, 1] }}
        rest={{ opacity: 1 }}
      >
        <circle cx="21.8" cy="19" r="0.9" fill="currentColor" />
        <circle cx="26.2" cy="19" r="0.9" fill="currentColor" />
      </Loop>
      <Loop
        {...props}
        times={[0, 0.16, 0.36, 0.54, 0.7, 1]}
        animate={{ y: [0, 1.6, 5.4, 8.4, 8.4, 0], opacity: [1, 1, 1, 0, 0, 1] }}
        rest={{ y: 0, opacity: 0 }}
      >
        <circle cx="24" cy="19" r="1.05" fill="currentColor" />
      </Loop>
      <Loop
        {...props}
        times={[0, 0.7, 0.84, 1]}
        animate={{ opacity: [0.28, 0.28, 1, 0.28] }}
        rest={{ opacity: 1 }}
      >
        <path d="M24 33.6 30.2 43.4H17.8Z" {...washStrong} />
        <path d="M24 33.6 30.2 43.4H17.8Z" {...fine} />
        <path d="M24 36.6v3" {...fine} />
        <circle cx="24" cy="41.3" r="0.7" fill="currentColor" />
      </Loop>
    </Frame>
  );
}

export function GlyphBreakerIcon(props: IconProps) {
  return (
    <Frame>
      <rect x="27" y="13" width="15" height="15" rx="3" {...wash} />
      <DrawPath play={props.play} d="M30 13h9a3 3 0 0 1 3 3v9a3 3 0 0 1-3 3h-5l-3.5 3.5V28H30a3 3 0 0 1-3-3v-9a3 3 0 0 1 3-3Z" />
      <path d="M34.5 13V9.5" {...ink} />
      <path d="M32.4 9.5h4.2" {...ink} />
      <circle cx="31.6" cy="20.2" r="1.05" fill="currentColor" />
      <circle cx="37.2" cy="20.2" r="1.05" fill="currentColor" />
      <Loop
        {...props}
        times={[0, 0.4, 0.54, 0.8, 1]}
        animate={{ opacity: [1, 1, 0, 0, 1] }}
        rest={{ opacity: 0 }}
      >
        <path d="M17 10v28" {...ink} />
      </Loop>
      <Loop
        {...props}
        times={[0, 0.4, 0.54, 0.8, 1]}
        animate={{ opacity: [0, 0, 1, 1, 0] }}
        rest={{ opacity: 1 }}
      >
        <path d="M17 10v9" {...ink} />
        <path d="M17 29v9" {...ink} />
      </Loop>
      <Loop
        {...props}
        times={[0, 0.26, 0.52, 0.78, 1]}
        animate={{ x: [0, 3, 9, 9, 0] }}
        rest={{ x: 9 }}
      >
        <path d="M5.5 24h6" {...ink} />
        <path d="M9.2 21.4 12.4 24 9.2 26.6" {...ink} />
      </Loop>
    </Frame>
  );
}

export function ContainerLabIcon(props: IconProps) {
  return (
    <Frame>
      <path d="M12 18 24 12l12 6v16l-12 6-12-6Z" {...wash} />
      <DrawPath play={props.play} d="M12 18 24 12l12 6v16l-12 6-12-6Z" />
      <DrawPath play={props.play} delay={0.06} d="M12 18l12 6 12-6M24 24v16" />
      <Loop
        {...props}
        times={[0, 0.28, 0.46, 0.7, 1]}
        animate={{ x: [0, 4, 4, 0, 0], opacity: [0, 1, 1, 0, 0] }}
        rest={{ x: 4, opacity: 1 }}
      >
        <path d="M6 24h8" {...ink} />
        <path d="M11 21.2 14.5 24 11 26.8" {...ink} />
      </Loop>
      <Loop
        {...props}
        times={[0, 0.5, 0.64, 0.88, 1]}
        animate={{ opacity: [0, 0, 1, 1, 0] }}
        rest={{ opacity: 1 }}
      >
        <path d="M30 32.5 33 35.5 40 27.5" {...ink} />
      </Loop>
    </Frame>
  );
}

export function ContainmentIcon(props: IconProps) {
  return (
    <Frame>
      <DrawPath play={props.play} d="M13 8h14a7 7 0 0 1 7 7v18a7 7 0 0 1-7 7H13a7 7 0 0 1-7-7V15a7 7 0 0 1 7-7Z" />
      <AgentBot x={9.4} y={19.2} w={10.2} h={9.2} />
      <DrawPath play={props.play} delay={0.08} d="M30.5 19h5v10h-5" />
      <Loop
        {...props}
        times={[0, 0.24, 0.4, 0.48, 1]}
        animate={{ x: [0, 4.2, 4.2, 0, 0], opacity: [0, 1, 1, 0, 0] }}
        rest={{ x: 4.2, opacity: 1 }}
      >
        <path d="M21.4 24h4.6" {...ink} />
        <path d="M23.8 21.8 26.2 24l-2.4 2.2" {...ink} />
      </Loop>
      <Loop
        {...props}
        times={[0, 0.28, 0.36, 0.46, 1]}
        animate={{ opacity: [0, 0, 1, 0, 0] }}
        rest={{ opacity: 1 }}
      >
        <path d="M39.2 21.6 42.4 26.4M42.4 21.6 39.2 26.4" {...ink} />
      </Loop>
      <Loop
        {...props}
        times={[0, 0.54, 0.7, 0.88, 1]}
        animate={{ x: [0, 3.2, 3.2, 3.2, 0], opacity: [0, 0, 1, 1, 0] }}
        rest={{ x: 3.2, opacity: 0 }}
      >
        <path d="M21.4 24h3.8" {...ink} />
        <path d="M23.2 21.8 25.2 24l-2 2.2" {...ink} />
      </Loop>
      <Loop
        {...props}
        times={[0, 0.72, 0.8, 0.92, 1]}
        animate={{ opacity: [0, 0, 1, 1, 0] }}
        rest={{ opacity: 0 }}
      >
        <path d="M24.2 17.6 25.8 19.2 29.0 15.4" {...ink} />
      </Loop>
    </Frame>
  );
}

export function CloudPilotIcon(props: IconProps) {
  return (
    <Frame>
      <path d="M10 22h24a5 5 0 0 0 .2-10 7.2 7.2 0 0 0-13.8-1.4A4.6 4.6 0 0 0 10 22Z" {...wash} />
      <DrawPath play={props.play} d="M10 22h24a5 5 0 0 0 .2-10 7.2 7.2 0 0 0-13.8-1.4A4.6 4.6 0 0 0 10 22Z" />
      <AgentBot x={8} y={28} w={10} h={9} />
      <Loop
        {...props}
        times={[0, 0.3, 0.48, 0.7, 1]}
        animate={{ x: [0, 5, 5, 0, 0], opacity: [0, 1, 1, 0, 0] }}
        rest={{ x: 5, opacity: 1 }}
      >
        <path d="M20 32h8" {...ink} />
        <path d="M25.2 29.4 28.6 32l-3.4 2.6" {...ink} />
      </Loop>
      <Loop
        {...props}
        times={[0, 0.52, 0.66, 0.88, 1]}
        animate={{ opacity: [0, 0, 1, 1, 0] }}
        rest={{ opacity: 1 }}
      >
        <path d="M32 28.5h8v8h-8Z" {...ink} />
        <path d="M34 32.4 35.6 34 38.4 30.6" {...ink} />
      </Loop>
    </Frame>
  );
}

export function ThreatLensIcon(props: IconProps) {
  return (
    <Frame>
      <circle cx="20" cy="20" r="11" {...wash} />
      <DrawPath play={props.play} d="M20 9a11 11 0 1 1 0 22 11 11 0 0 1 0-22Z" />
      <DrawPath play={props.play} delay={0.06} d="M9 20h22M20 9c3.2 3.4 3.2 18.6 0 22M20 9c-3.2 3.4-3.2 18.6 0 22" />
      <circle cx="16" cy="16" r="1.3" fill="currentColor" />
      <circle cx="24" cy="22" r="1.3" fill="currentColor" />
      <Loop
        {...props}
        times={[0, 0.32, 0.5, 0.74, 1]}
        animate={{ x: [0, 2, 2, 0, 0], y: [0, 2, 2, 0, 0] }}
        rest={{ x: 2, y: 2 }}
      >
        <circle cx="30" cy="30" r="6" {...ink} />
        <path d="M34.2 34.2 40 40" {...ink} />
      </Loop>
      <Loop
        {...props}
        times={[0, 0.55, 0.68, 0.9, 1]}
        animate={{ opacity: [0, 0, 1, 1, 0] }}
        rest={{ opacity: 1 }}
      >
        <path d="M28 14h8v6h-8Z" {...ink} />
        <path d="M30 17h4" {...ink} />
      </Loop>
    </Frame>
  );
}

export function BlastlineIcon(props: IconProps) {
  return (
    <Frame>
      <rect x="7" y="12" width="10" height="8" rx="1.4" {...wash} />
      <rect x="31" y="28" width="10" height="8" rx="1.4" {...washStrong} />
      <DrawPath play={props.play} d="M7 12h10v8H7ZM31 28h10v8H31Z" />
      <DrawPath play={props.play} delay={0.06} d="M19 20h10v8H19Z" />
      <Loop
        {...props}
        times={[0, 0.28, 0.5, 0.74, 1]}
        animate={{ opacity: [0.2, 1, 1, 0.2, 0.2] }}
        rest={{ opacity: 1 }}
      >
        <path d="M17 16h6l4 6" {...ink} />
        <path d="M29 26.5 31.5 29" {...ink} />
      </Loop>
      <Loop
        {...props}
        times={[0, 0.52, 0.66, 0.88, 1]}
        animate={{ opacity: [0, 0, 1, 1, 0] }}
        rest={{ opacity: 1 }}
      >
        <path d="M22 34 26 38 34 28" {...ink} />
      </Loop>
    </Frame>
  );
}

export function ScryIcon(props: IconProps) {
  return (
    <Frame>
      <rect x="7" y="10" width="26" height="18" rx="2" {...wash} />
      <DrawPath play={props.play} d="M8 11h24v16H8Z" />
      <DrawPath play={props.play} delay={0.06} d="M16 31h8M14 35h12" />
      <DrawPath play={props.play} delay={0.1} d="M12 16h8M12 20h6M12 24h8" />
      <Loop
        {...props}
        times={[0, 0.3, 0.48, 0.72, 1]}
        animate={{ opacity: [0, 1, 1, 0, 0], y: [2, 0, 0, 2, 2] }}
        rest={{ opacity: 1, y: 0 }}
      >
        <path d="M28 14h10v8H28Z" {...ink} />
        <path d="M30.5 18h5" {...ink} />
      </Loop>
      <Loop
        {...props}
        times={[0, 0.52, 0.66, 0.88, 1]}
        animate={{ opacity: [0, 0, 1, 1, 0] }}
        rest={{ opacity: 1 }}
      >
        <path d="M30 28.5 33 31.5 40 23.5" {...ink} />
      </Loop>
    </Frame>
  );
}

export function RuleProofIcon(props: IconProps) {
  return (
    <Frame>
      <rect x="6" y="14" width="10" height="20" rx="1.5" {...wash} />
      <rect x="32" y="14" width="10" height="20" rx="1.5" {...wash} />
      <DrawPath play={props.play} d="M6 14h10v20H6ZM32 14h10v20H32Z" />
      <DrawPath play={props.play} delay={0.06} d="M20 10v28" />
      <path d="M20 18h4M20 24h4M20 30h4" {...ink} />
      <Loop
        {...props}
        times={[0, 0.3, 0.48, 0.7, 1]}
        animate={{ x: [0, 8, 8, 0, 0], opacity: [0, 1, 1, 0, 0] }}
        rest={{ x: 8, opacity: 1 }}
      >
        <path d="M10 24h8" {...ink} />
        <path d="M15.2 21.4 18.4 24l-3.2 2.6" {...ink} />
      </Loop>
      <Loop
        {...props}
        times={[0, 0.5, 0.62, 0.84, 1]}
        animate={{ opacity: [0, 0, 1, 1, 0] }}
        rest={{ opacity: 1 }}
      >
        <path d="M24.5 21.5 28 25.5M28 21.5 24.5 25.5" {...ink} />
      </Loop>
    </Frame>
  );
}

export function CloudStrikeIcon(props: IconProps) {
  return (
    <Frame>
      <rect x="8" y="12" width="32" height="24" rx="3" {...wash} />
      <DrawPath play={props.play} d="M8 12h32v24H8Z" />
      <DrawPath play={props.play} delay={0.06} d="M8 18h32" />
      <Loop
        {...props}
        times={[0, 0.28, 0.46, 0.68, 1]}
        animate={{ opacity: [0, 1, 1, 0, 0], y: [2, 0, 0, 2, 2] }}
        rest={{ opacity: 1, y: 0 }}
      >
        <path d="M16 28 13 33h4l-1.5 5 6-7h-4l1.5-3Z" {...ink} />
      </Loop>
      <Loop
        {...props}
        times={[0, 0.5, 0.64, 0.88, 1]}
        animate={{ opacity: [0, 0, 1, 1, 0] }}
        rest={{ opacity: 1 }}
      >
        <path d="M28 24 34 26.2v3.4c0 2.4-2 4-6 5-4-1-6-2.6-6-5v-3.4Z" {...ink} />
      </Loop>
    </Frame>
  );
}

export function BuildBreakerIcon(props: IconProps) {
  return (
    <Frame>
      <rect x="8" y="14" width="20" height="22" rx="2" {...wash} />
      <DrawPath play={props.play} d="M8 14h20v22H8Z" />
      <DrawPath play={props.play} delay={0.06} d="M12 20h12M12 25h8" />
      <Loop
        {...props}
        times={[0, 0.28, 0.46, 0.68, 1]}
        animate={{ x: [0, 4, 4, 0, 0], opacity: [0, 1, 1, 0, 0] }}
        rest={{ x: 4, opacity: 1 }}
      >
        <path d="M28 22h8" {...ink} />
        <path d="M33.2 19.4 36.6 22l-3.4 2.6" {...ink} />
      </Loop>
      <Loop
        {...props}
        times={[0, 0.5, 0.64, 0.86, 1]}
        animate={{ opacity: [0, 0, 1, 1, 0] }}
        rest={{ opacity: 1 }}
      >
        <circle cx="38" cy="32" r="4.2" {...ink} />
        <path d="M38 30.2v2.2M38 34.4h.01" {...ink} />
      </Loop>
    </Frame>
  );
}

export function OriginTraceIcon(props: IconProps) {
  return (
    <Frame>
      <circle cx="9" cy="24" r="3.1" {...ink} />
      <circle cx="9" cy="24" r="1.15" fill="currentColor" />
      <Loop
        {...props}
        times={[0, 0.22, 0.4, 0.7, 1]}
        animate={{ opacity: [0.25, 1, 0.35, 0.25, 0.25], scale: [0.86, 1.12, 1, 0.86, 0.86] }}
        rest={{ opacity: 1, scale: 1 }}
      >
        <circle cx="9" cy="24" r="6.2" {...ink} />
      </Loop>
      <path d="M16.4 24H25" {...ink} />
      <path d="M22.4 21.6 25.2 24 22.4 26.4" {...ink} />
      <Loop
        {...props}
        times={[0, 0.16, 0.48, 0.72, 1]}
        animate={{ x: [0, 0, 8.2, 8.2, 0], opacity: [0, 1, 1, 0, 0] }}
        rest={{ x: 8.2, opacity: 0 }}
      >
        <circle cx="16.4" cy="24" r="1.35" fill="currentColor" />
      </Loop>
      <path d="M29 8h9l5 5v27H29Z" {...wash} />
      <DrawPath play={props.play} d="M29 8h9l5 5v27H29Z" />
      <DrawPath play={props.play} delay={0.06} d="M38 8v5h5" />
      <DrawPath play={props.play} delay={0.1} d="M32 18h8M32 30h7M32 34h5" />
      <Loop
        {...props}
        times={[0, 0.4, 0.54, 0.82, 1]}
        animate={{ opacity: [0.25, 0.25, 1, 1, 0.25] }}
        rest={{ opacity: 1 }}
      >
        <rect x="30.8" y="21.2" width="10.4" height="5.2" rx="0.8" {...washStrong} />
        <path d="M32 23.8h8" {...ink} />
      </Loop>
    </Frame>
  );
}

export function ShellReachIcon(props: IconProps) {
  return (
    <Frame>
      <rect x="7" y="12" width="22" height="24" rx="2.5" {...wash} />
      <DrawPath play={props.play} d="M7 12h22v24H7Z" />
      <DrawPath play={props.play} delay={0.06} d="M12 20 17 24 12 28" />
      <DrawPath play={props.play} delay={0.1} d="M19 28h6" />
      <Loop
        {...props}
        times={[0, 0.28, 0.46, 0.68, 1]}
        animate={{ x: [0, 5, 5, 0, 0], opacity: [0, 1, 1, 0, 0] }}
        rest={{ x: 5, opacity: 1 }}
      >
        <path d="M29 18h8" {...ink} />
        <path d="M34.2 15.4 37.6 18l-3.4 2.6" {...ink} />
      </Loop>
      <Loop
        {...props}
        times={[0, 0.5, 0.64, 0.86, 1]}
        animate={{ opacity: [0, 0, 1, 1, 0] }}
        rest={{ opacity: 1 }}
      >
        <path d="M32 28h8v8h-8Z" {...ink} />
        <path d="M34 32h4" {...ink} />
      </Loop>
    </Frame>
  );
}

export function DigestWatchIcon(props: IconProps) {
  return (
    <Frame>
      <rect x="8" y="10" width="20" height="14" rx="2" {...wash} />
      <DrawPath play={props.play} d="M8 10h20v14H8Z" />
      <DrawPath play={props.play} delay={0.06} d="M12 15h12M12 19h8" />
      <DrawPath play={props.play} delay={0.1} d="M14 30c0-4 2.6-6.5 6.5-6.5S27 26 27 30v3" />
      <Loop
        {...props}
        times={[0, 0.3, 0.48, 0.7, 1]}
        animate={{ opacity: [0, 1, 1, 0, 0], x: [2, 0, 0, 2, 2] }}
        rest={{ opacity: 1, x: 0 }}
      >
        <path d="M30 26h10v10H30Z" {...ink} />
        <path d="M32.5 31h5" {...ink} />
      </Loop>
      <Loop
        {...props}
        times={[0, 0.52, 0.66, 0.88, 1]}
        animate={{ opacity: [0, 0, 1, 1, 0] }}
        rest={{ opacity: 1 }}
      >
        <path d="M33 16 36 20 33 24 30 20Z" {...ink} />
      </Loop>
    </Frame>
  );
}

export function WiresharkMcpIcon(props: IconProps) {
  return (
    <Frame>
      <path d="M8 12h10l3 3-3 3H8l-3-3Z" {...wash} />
      <DrawPath play={props.play} d="M8 12h10l3 3-3 3H8l-3-3Z" />
      <DrawPath play={props.play} delay={0.06} d="M8 24h10l3 3-3 3H8l-3-3Z" />
      <Loop
        {...props}
        times={[0, 0.3, 0.5, 0.74, 1]}
        animate={{ x: [0, 2, 2, 0, 0], y: [0, 1, 1, 0, 0] }}
        rest={{ x: 2, y: 1 }}
      >
        <circle cx="30" cy="22" r="6.5" {...ink} />
        <path d="M34.6 26.6 40 32" {...ink} />
      </Loop>
      <Loop
        {...props}
        times={[0, 0.52, 0.66, 0.88, 1]}
        animate={{ opacity: [0, 0, 1, 1, 0] }}
        rest={{ opacity: 1 }}
      >
        <path d="M26 36h12" {...ink} />
        <circle cx="28" cy="36" r="1.2" fill="currentColor" />
        <circle cx="34" cy="36" r="1.2" fill="currentColor" />
      </Loop>
    </Frame>
  );
}

export function AgentStrikeIcon(props: IconProps) {
  return (
    <Frame>
      <AgentBot x={7} y={16} w={16} h={14} />
      <rect x="28" y="12" width="13" height="16" rx="2" {...wash} />
      <DrawPath play={props.play} d="M28 12h13v16H28Z" />
      <DrawPath play={props.play} delay={0.06} d="M31 17h7M31 21h5" />
      <Loop
        {...props}
        times={[0, 0.28, 0.46, 0.68, 1]}
        animate={{ x: [0, 3, 3, 0, 0], opacity: [0, 1, 1, 0, 0] }}
        rest={{ x: 3, opacity: 1 }}
      >
        <path d="M22 24h6" {...ink} />
        <path d="M25.4 21.4 28.6 24l-3.2 2.6" {...ink} />
      </Loop>
      <Loop
        {...props}
        times={[0, 0.5, 0.64, 0.86, 1]}
        animate={{ opacity: [0, 0, 1, 1, 0] }}
        rest={{ opacity: 1 }}
      >
        <path d="M30 34h10" {...ink} />
        <path d="M32 31.5 34.5 34 39 28.5" {...ink} />
      </Loop>
    </Frame>
  );
}

export function PacketSentryIcon(props: IconProps) {
  return (
    <Frame>
      <path d="M8 16h10l3 3-3 3H8l-3-3Z" {...wash} />
      <DrawPath play={props.play} d="M8 16h10l3 3-3 3H8l-3-3Z" />
      <DrawPath play={props.play} delay={0.06} d="M8 28h10l3 3-3 3H8l-3-3Z" />
      <Loop
        {...props}
        times={[0, 0.28, 0.46, 0.68, 1]}
        animate={{ opacity: [0.3, 1, 1, 0.3, 0.3] }}
        rest={{ opacity: 1 }}
      >
        <path d="M24 14c3-3.4 6.4-5 10-5s7 1.6 10 5c-3 3.4-6.4 5-10 5s-7-1.6-10-5Z" {...ink} />
        <circle cx="34" cy="14" r="1.6" fill="currentColor" />
      </Loop>
      <Loop
        {...props}
        times={[0, 0.5, 0.64, 0.86, 1]}
        animate={{ opacity: [0, 0, 1, 1, 0] }}
        rest={{ opacity: 1 }}
      >
        <path d="M28 30h12v8H28Z" {...ink} />
        <path d="M31 34h6" {...ink} />
      </Loop>
    </Frame>
  );
}

export function K8AdmissionIcon(props: IconProps) {
  return (
    <Frame>
      <circle cx="16" cy="24" r="8" {...wash} />
      <DrawPath play={props.play} d="M16 16a8 8 0 1 1 0 16 8 8 0 0 1 0-16Z" />
      <DrawPath play={props.play} delay={0.06} d="M16 18.5v3M16 26.5v3M10.5 24h3M18.5 24h3" />
      <DrawPath play={props.play} delay={0.1} d="M30 12v24" />
      <Loop
        {...props}
        times={[0, 0.28, 0.46, 0.68, 1]}
        animate={{ x: [0, 6, 6, 0, 0], opacity: [0, 1, 1, 0, 0] }}
        rest={{ x: 6, opacity: 1 }}
      >
        <rect x="20" y="20" width="7" height="8" rx="1" {...ink} />
      </Loop>
      <Loop
        {...props}
        times={[0, 0.48, 0.6, 0.82, 1]}
        animate={{ opacity: [0, 0, 1, 1, 0] }}
        rest={{ opacity: 1 }}
      >
        <path d="M34 20.5 39 26.5M39 20.5 34 26.5" {...ink} />
      </Loop>
    </Frame>
  );
}

export function DeflectraIcon(props: IconProps) {
  return (
    <Frame>
      <path d="M24 8 37 13v9.4c0 7.4-5 12.4-13 14.8C16 34.8 11 29.8 11 22.4V13Z" {...wash} />
      <DrawPath play={props.play} d="M24 8 37 13v9.4c0 7.4-5 12.4-13 14.8C16 34.8 11 29.8 11 22.4V13Z" />
      <Loop
        {...props}
        times={[0, 0.26, 0.42, 0.62, 1]}
        animate={{ x: [0, 6, 6, 0, 0], opacity: [0, 1, 1, 0, 0] }}
        rest={{ x: 6, opacity: 1 }}
      >
        <path d="M6 22h10" {...ink} />
        <path d="M13.2 19.2 16.6 22l-3.4 2.8" {...ink} />
      </Loop>
      <Loop
        {...props}
        times={[0, 0.46, 0.58, 0.8, 1]}
        animate={{ opacity: [0, 0, 1, 1, 0] }}
        rest={{ opacity: 1 }}
      >
        <path d="M20 20.5 24 25.5M24 20.5 20 25.5" {...ink} />
      </Loop>
      <Loop
        {...props}
        times={[0, 0.66, 0.78, 0.94, 1]}
        animate={{ opacity: [0, 0, 1, 1, 0] }}
        rest={{ opacity: 0 }}
      >
        <path d="M28 22h8" {...ink} />
        <path d="M33.2 19.2 36.6 22l-3.4 2.8" {...ink} />
      </Loop>
    </Frame>
  );
}

export function EscapeArmedIcon(props: IconProps) {
  return (
    <Frame>
      <rect x="8" y="18" width="18" height="18" rx="2" {...wash} />
      <DrawPath play={props.play} d="M8 18h18v18H8Z" />
      <DrawPath play={props.play} delay={0.06} d="M8 23h18" />
      <DrawPath play={props.play} delay={0.1} d="M30 12h10v10H30Z" />
      <Loop
        {...props}
        times={[0, 0.28, 0.46, 0.68, 1]}
        animate={{ y: [0, -6, -6, 0, 0], opacity: [0, 1, 1, 0, 0] }}
        rest={{ y: -6, opacity: 1 }}
      >
        <path d="M17 32V22" {...ink} />
        <path d="M14.2 25.2 17 22l2.8 3.2" {...ink} />
      </Loop>
      <Loop
        {...props}
        times={[0, 0.5, 0.64, 0.86, 1]}
        animate={{ opacity: [0, 0, 1, 1, 0] }}
        rest={{ opacity: 1 }}
      >
        <path d="M32 30.5 35 33.5 42 25.5" {...ink} />
      </Loop>
    </Frame>
  );
}

export function AgentPotIcon(props: IconProps) {
  return (
    <Frame>
      <path d="M16 22h16l-2 14H18Z" {...wash} />
      <DrawPath play={props.play} d="M16 22h16l-2 14H18Z" />
      <DrawPath play={props.play} delay={0.06} d="M14 22h20" />
      <circle cx="24" cy="14" r="3" {...ink} />
      <path d="M24 17v3" {...ink} />
      <Loop
        {...props}
        times={[0, 0.3, 0.5, 0.74, 1]}
        animate={{ x: [0, 4, 4, 0, 0], opacity: [0, 1, 1, 0, 0] }}
        rest={{ x: 4, opacity: 1 }}
      >
        <AgentBot x={4} y={28} w={9} h={8} />
      </Loop>
      <Loop
        {...props}
        times={[0, 0.54, 0.68, 0.9, 1]}
        animate={{ opacity: [0, 0, 1, 1, 0] }}
        rest={{ opacity: 1 }}
      >
        <path d="M34 28h8v8h-8Z" {...ink} />
        <path d="M36 32h4" {...ink} />
      </Loop>
    </Frame>
  );
}

export function PulseIcon(props: IconProps) {
  return (
    <Frame>
      <path d="M7 14h10l3 3-3 3H7l-3-3Z" {...wash} />
      <DrawPath play={props.play} d="M7 14h10l3 3-3 3H7l-3-3Z" />
      <DrawPath play={props.play} delay={0.06} d="M7 26h10l3 3-3 3H7l-3-3Z" />
      <Loop
        {...props}
        times={[0, 0.28, 0.46, 0.7, 1]}
        animate={{ opacity: [0.35, 1, 1, 0.35, 0.35] }}
        rest={{ opacity: 1 }}
      >
        <path d="M24 18h4l2-5 3 10 2-5h5" {...ink} />
      </Loop>
      <Loop
        {...props}
        times={[0, 0.5, 0.64, 0.86, 1]}
        animate={{ opacity: [0, 0, 1, 1, 0] }}
        rest={{ opacity: 1 }}
      >
        <path d="M28 32h12v8H28Z" {...ink} />
        <path d="M31 36h6" {...ink} />
      </Loop>
    </Frame>
  );
}

export function SecboxIcon(props: IconProps) {
  return (
    <Frame>
      <rect x="7" y="12" width="20" height="24" rx="2" {...wash} />
      <DrawPath play={props.play} d="M7 12h20v24H7Z" />
      <DrawPath play={props.play} delay={0.06} d="M7 18h20" />
      <DrawPath play={props.play} delay={0.1} d="M11 24h10M11 29h7" />
      <Loop
        {...props}
        times={[0, 0.3, 0.48, 0.72, 1]}
        animate={{ x: [0, 2, 2, 0, 0], y: [0, 1, 1, 0, 0] }}
        rest={{ x: 2, y: 1 }}
      >
        <circle cx="32" cy="28" r="5.5" {...ink} />
        <path d="M36 32 41 37" {...ink} />
      </Loop>
      <Loop
        {...props}
        times={[0, 0.52, 0.66, 0.88, 1]}
        animate={{ opacity: [0, 0, 1, 1, 0] }}
        rest={{ opacity: 1 }}
      >
        <path d="M29 14h10v7H29Z" {...ink} />
        <path d="M31.5 17.5h5" {...ink} />
      </Loop>
    </Frame>
  );
}

export function BotJailIcon(props: IconProps) {
  return (
    <Frame>
      <DrawPath play={props.play} d="M14 10v28M22 10v28M30 10v28" />
      <DrawPath play={props.play} delay={0.06} d="M10 10h28M10 38h28" />
      <AgentBot x={16} y={20} w={12} h={10} />
      <Loop
        {...props}
        times={[0, 0.3, 0.5, 0.74, 1]}
        animate={{ x: [0, 2, -1, 0, 0] }}
        rest={{ x: 0 }}
      >
        <AgentBot x={34} y={18} w={9} h={8} />
      </Loop>
      <Loop
        {...props}
        times={[0, 0.52, 0.66, 0.88, 1]}
        animate={{ opacity: [0, 0, 1, 1, 0] }}
        rest={{ opacity: 1 }}
      >
        <path d="M8 24h4" {...ink} />
      </Loop>
    </Frame>
  );
}

export function TraceveilIcon(props: IconProps) {
  return (
    <Frame>
      <rect x="8" y="10" width="10" height="10" rx="1.5" {...wash} />
      <rect x="30" y="10" width="10" height="10" rx="1.5" {...wash} />
      <rect x="19" y="28" width="10" height="10" rx="1.5" {...washStrong} />
      <DrawPath play={props.play} d="M8 10h10v10H8ZM30 10h10v10H30ZM19 28h10v10H19Z" />
      <DrawPath play={props.play} delay={0.06} d="M18 15h12M13 20v8h6M35 20v8h-6" />
      <Loop
        {...props}
        times={[0, 0.3, 0.48, 0.72, 1]}
        animate={{ opacity: [0, 1, 1, 0, 0] }}
        rest={{ opacity: 1 }}
      >
        <circle cx="38" cy="32" r="3.2" {...ink} />
        <path d="M38 29.2v-3" {...ink} />
      </Loop>
      <Loop
        {...props}
        times={[0, 0.52, 0.66, 0.88, 1]}
        animate={{ opacity: [0, 0, 1, 1, 0] }}
        rest={{ opacity: 1 }}
      >
        <path d="M21.5 33.2 23.2 35 27 30.6" {...ink} />
      </Loop>
    </Frame>
  );
}

export function LiveCveIcon(props: IconProps) {
  return (
    <Frame>
      <path d="M8 16 18 11l10 5v14l-10 5-10-5Z" {...wash} />
      <DrawPath play={props.play} d="M8 16 18 11l10 5v14l-10 5-10-5Z" />
      <DrawPath play={props.play} delay={0.06} d="M8 16l10 5 10-5M18 21v14" />
      <Loop
        {...props}
        times={[0, 0.3, 0.5, 0.74, 1]}
        animate={{ opacity: [0.25, 1, 1, 0.25, 0.25] }}
        rest={{ opacity: 1 }}
      >
        <path d="M31 14h10M31 20h8M31 26h10" {...ink} />
        <circle cx="29" cy="14" r="1.2" fill="currentColor" />
        <circle cx="29" cy="20" r="1.2" fill="currentColor" />
      </Loop>
      <Loop
        {...props}
        times={[0, 0.52, 0.66, 0.88, 1]}
        animate={{ opacity: [0, 0, 1, 1, 0] }}
        rest={{ opacity: 1 }}
      >
        <path d="M30 34.5 33 37.5 40 29.5" {...ink} />
      </Loop>
    </Frame>
  );
}

export function ResilienceOpsIcon(props: IconProps) {
  return (
    <Frame>
      <rect x="7" y="14" width="14" height="20" rx="2" {...wash} />
      <DrawPath play={props.play} d="M7 14h14v20H7Z" />
      <DrawPath play={props.play} delay={0.06} d="M10 24h3l1.5-3 2 6 1.5-3H21" />
      <Loop
        {...props}
        times={[0, 0.28, 0.44, 0.62, 1]}
        animate={{ opacity: [0, 1, 1, 0, 0] }}
        rest={{ opacity: 1 }}
      >
        <path d="M26 12 30 16 26 20 22 16Z" {...ink} />
      </Loop>
      <Loop
        {...props}
        times={[0, 0.48, 0.64, 0.86, 1]}
        animate={{ opacity: [0, 0, 1, 1, 0], rotate: [0, 0, 20, 20, 0] }}
        rest={{ opacity: 1, rotate: 0 }}
      >
        <path d="M34 18a7 7 0 1 1-2.4 1" {...ink} />
        <path d="M34 18v3.5h-3.5" {...ink} />
      </Loop>
      <Loop
        {...props}
        times={[0, 0.7, 0.82, 0.96, 1]}
        animate={{ opacity: [0, 0, 1, 1, 0] }}
        rest={{ opacity: 0 }}
      >
        <path d="M28 34.5 31 37.5 38 29.5" {...ink} />
      </Loop>
    </Frame>
  );
}

export function EgressGateIcon(props: IconProps) {
  return (
    <Frame>
      <rect x="6" y="14" width="14" height="20" rx="2" {...wash} />
      <DrawPath play={props.play} d="M6 14h14v20H6Z" />
      <AgentBot x={8} y={20} w={10} h={9} />
      <DrawPath play={props.play} delay={0.08} d="M26 10v28" />
      <path d="M26 10h5M26 38h5" {...ink} />
      <Loop
        {...props}
        times={[0, 0.28, 0.46, 0.68, 1]}
        animate={{ x: [0, 5, 5, 0, 0], opacity: [0, 1, 1, 0, 0] }}
        rest={{ x: 5, opacity: 1 }}
      >
        <path d="M18 24h6" {...ink} />
        <path d="M21.4 21.4 24.6 24l-3.2 2.6" {...ink} />
      </Loop>
      <Loop
        {...props}
        times={[0, 0.5, 0.64, 0.86, 1]}
        animate={{ opacity: [0, 0, 1, 1, 0] }}
        rest={{ opacity: 1 }}
      >
        <path d="M32 20h8v8h-8Z" {...ink} />
        <path d="M34.5 24h3" {...ink} />
      </Loop>
    </Frame>
  );
}

export function WeightTriageIcon(props: IconProps) {
  return (
    <Frame>
      <path d="M12 16 24 10l12 6v16l-12 6-12-6Z" {...wash} />
      <DrawPath play={props.play} d="M12 16 24 10l12 6v16l-12 6-12-6Z" />
      <DrawPath play={props.play} delay={0.06} d="M12 16l12 6 12-6M24 22v16" />
      <Loop
        {...props}
        times={[0, 0.3, 0.5, 0.74, 1]}
        animate={{ y: [0, 8, 8, 0, 0], opacity: [0.3, 1, 1, 0.3, 0.3] }}
        rest={{ y: 8, opacity: 1 }}
      >
        <path d="M10 18h28" {...ink} />
      </Loop>
      <Loop
        {...props}
        times={[0, 0.52, 0.66, 0.88, 1]}
        animate={{ opacity: [0, 0, 1, 1, 0] }}
        rest={{ opacity: 1 }}
      >
        <path d="M32 32 36 36 42 28" {...ink} />
      </Loop>
    </Frame>
  );
}

export function PatchGapIcon(props: IconProps) {
  return (
    <Frame>
      <DrawPath play={props.play} d="M6 24h10M32 24h10" />
      <DrawPath play={props.play} delay={0.06} d="M6 18v12M42 18v12" />
      <rect x="16" y="18" width="16" height="12" rx="2" {...wash} />
      <Loop
        {...props}
        times={[0, 0.28, 0.46, 0.68, 1]}
        animate={{ opacity: [0, 1, 1, 0, 0], scale: [0.9, 1, 1, 0.9, 0.9] }}
        rest={{ opacity: 1, scale: 1 }}
      >
        <rect x="16" y="18" width="16" height="12" rx="2" {...ink} />
        <path d="M20 24h8" {...ink} />
      </Loop>
      <Loop
        {...props}
        times={[0, 0.52, 0.66, 0.88, 1]}
        animate={{ opacity: [0, 0, 1, 1, 0] }}
        rest={{ opacity: 1 }}
      >
        <path d="M20 34.5 23 37.5 30 29.5" {...ink} />
      </Loop>
    </Frame>
  );
}

export function CoreOpsIcon(props: IconProps) {
  return (
    <Frame>
      <rect x="6" y="8" width="22" height="9" rx="1.4" {...wash} />
      <rect x="6" y="19.5" width="22" height="9" rx="1.4" {...washStrong} />
      <rect x="6" y="31" width="22" height="9" rx="1.4" {...wash} />
      <DrawPath play={props.play} d="M6 8h22v9H6ZM6 19.5h22v9H6ZM6 31h22v9H6Z" />
      <circle cx="10" cy="12.5" r="1.15" fill="currentColor" />
      <circle cx="10" cy="24" r="1.15" fill="currentColor" />
      <circle cx="10" cy="35.5" r="1.15" fill="currentColor" />
      <Loop
        {...props}
        times={[0, 0.22, 0.36, 0.58, 1]}
        animate={{ opacity: [1, 1, 0, 1, 1] }}
        rest={{ opacity: 1 }}
      >
        <path d="M13 24h3.2l1.8-4.2 2.6 8.4 1.8-4.2H27" {...ink} />
      </Loop>
      <Loop
        {...props}
        times={[0, 0.26, 0.38, 0.52, 1]}
        animate={{ opacity: [0, 0, 1, 0, 0] }}
        rest={{ opacity: 0 }}
      >
        <path d="M13 24h2.6l1.6-7 2.8 14 1.6-7H27" {...ink} />
        <path d="M31 10.5 35.2 14.7 31 18.9 26.8 14.7Z" {...ink} />
      </Loop>
      <Loop
        {...props}
        times={[0, 0.48, 0.66, 0.86, 1]}
        animate={{ opacity: [0.35, 0.35, 1, 1, 0.35] }}
        rest={{ opacity: 1 }}
      >
        <path d="M39 20a7.2 7.2 0 1 1-2.4 1.1" {...ink} />
        <path d="M39 20v3.8h-3.8" {...ink} />
      </Loop>
      <Loop
        {...props}
        times={[0, 0.7, 0.82, 0.96, 1]}
        animate={{ opacity: [0, 0, 1, 1, 0] }}
        rest={{ opacity: 1 }}
      >
        <path d="M31 34.2 34.2 37.4 41.5 28.8" {...ink} />
      </Loop>
    </Frame>
  );
}

export function ForkGuardIcon(props: IconProps) {
  return (
    <Frame>
      <rect x="8" y="12" width="22" height="24" rx="2.5" {...wash} />
      <DrawPath play={props.play} d="M8 12h22v24H8Z" />
      <DrawPath play={props.play} delay={0.06} d="M13 20h12M13 25h8" />
      <Loop
        {...props}
        times={[0, 0.28, 0.46, 0.68, 1]}
        animate={{ opacity: [0, 1, 1, 0, 0], y: [2, 0, 0, 2, 2] }}
        rest={{ opacity: 1, y: 0 }}
      >
        <path d="M16 32h8" {...ink} />
        <circle cx="18" cy="32" r="1.2" fill="currentColor" />
      </Loop>
      <Loop
        {...props}
        times={[0, 0.5, 0.64, 0.86, 1]}
        animate={{ opacity: [0, 0, 1, 1, 0] }}
        rest={{ opacity: 1 }}
      >
        <path d="M32 16h9v14h-9Z" {...ink} />
        <path d="M34.5 21h4M34.5 25h3" {...ink} />
      </Loop>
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
      <Loop
        {...props}
        times={[0, 0.3, 0.5, 0.74, 1]}
        animate={{ x: [0, 5, 5, 0, 0] }}
        rest={{ x: 5 }}
      >
        <rect x="6" y="10" width="13" height="11" rx="1.2" {...ink} />
        <circle cx="10.4" cy="14.4" r="1.6" {...ink} />
        <path d="M13.6 13.4h3.4M13.6 16.6h2.6" {...ink} />
      </Loop>
      <Loop
        {...props}
        times={[0, 0.54, 0.68, 0.9, 1]}
        animate={{ opacity: [0, 0, 1, 1, 0] }}
        rest={{ opacity: 1 }}
      >
        <path d="M22 22.5 25 25.5 31 18.5" {...ink} />
      </Loop>
    </Frame>
  );
}

export function AssumeBoundIcon(props: IconProps) {
  return (
    <Frame>
      <AgentBot x={6} y={16} w={12} h={11} />
      <DrawPath play={props.play} d="M22 24h8" />
      <circle cx="36" cy="18" r="5" {...wash} />
      <DrawPath play={props.play} delay={0.06} d="M36 13a5 5 0 1 1 0 10 5 5 0 0 1 0-10Z" />
      <path d="M36 18h6M40 18v3" {...ink} />
      <Loop
        {...props}
        times={[0, 0.3, 0.5, 0.74, 1]}
        animate={{ opacity: [0, 1, 1, 0, 0], x: [0, 2, 2, 0, 0] }}
        rest={{ opacity: 1, x: 2 }}
      >
        <path d="M28 30h12v8H28Z" {...ink} />
        <path d="M31 34h6" {...ink} />
      </Loop>
      <Loop
        {...props}
        times={[0, 0.54, 0.68, 0.9, 1]}
        animate={{ opacity: [0, 0, 1, 1, 0] }}
        rest={{ opacity: 1 }}
      >
        <path d="M20 34.5 22.5 37 28 30.5" {...ink} />
      </Loop>
    </Frame>
  );
}

export function DomVaultIcon(props: IconProps) {
  return (
    <Frame>
      <rect x="7" y="12" width="28" height="22" rx="2" {...wash} />
      <DrawPath play={props.play} d="M7 12h28v22H7Z" />
      <DrawPath play={props.play} delay={0.06} d="M7 18h28" />
      <circle cx="11" cy="15" r="0.9" fill="currentColor" />
      <circle cx="14.5" cy="15" r="0.9" fill="currentColor" />
      <Loop
        {...props}
        times={[0, 0.28, 0.46, 0.68, 1]}
        animate={{ opacity: [0, 1, 1, 0, 0] }}
        rest={{ opacity: 1 }}
      >
        <path d="M12 24h10M12 28h7" {...ink} />
      </Loop>
      <Loop
        {...props}
        times={[0, 0.5, 0.64, 0.86, 1]}
        animate={{ opacity: [0, 0, 1, 1, 0] }}
        rest={{ opacity: 1 }}
      >
        <rect x="22" y="23" width="10" height="8" rx="1" {...ink} />
        <path d="M24.2 23v-2a2.6 2.6 0 0 1 5.2 0V23" {...ink} />
      </Loop>
    </Frame>
  );
}

export function CloudDfirIcon(props: IconProps) {
  return (
    <Frame>
      <rect x="7" y="12" width="16" height="22" rx="2" {...wash} />
      <DrawPath play={props.play} d="M7 12h16v22H7Z" />
      <DrawPath play={props.play} delay={0.06} d="M11 18h8M11 23h6" />
      <Loop
        {...props}
        times={[0, 0.28, 0.46, 0.68, 1]}
        animate={{ opacity: [0, 1, 1, 0, 0], y: [2, 0, 0, 2, 2] }}
        rest={{ opacity: 1, y: 0 }}
      >
        <path d="M26 14h12v10H26Z" {...ink} />
        <path d="M29 19h6" {...ink} />
      </Loop>
      <Loop
        {...props}
        times={[0, 0.5, 0.64, 0.86, 1]}
        animate={{ opacity: [0, 0, 1, 1, 0] }}
        rest={{ opacity: 1 }}
      >
        <path d="M26 28h14v10H26Z" {...ink} />
        <path d="M30 33h6" {...ink} />
        <path d="M32 30.5v-2a2 2 0 0 1 4 0v2" {...ink} />
      </Loop>
    </Frame>
  );
}

export function StrataIcon(props: IconProps) {
  return (
    <Frame>
      <rect x="7" y="10" width="22" height="28" rx="2" {...wash} />
      <DrawPath play={props.play} d="M7 10h22v28H7Z" />
      <DrawPath play={props.play} delay={0.06} d="M11 16h14M11 22h10M11 28h14M11 34h8" />
      <Loop
        {...props}
        times={[0, 0.28, 0.46, 0.68, 1]}
        animate={{ opacity: [0, 1, 1, 0, 0] }}
        rest={{ opacity: 1 }}
      >
        <path d="M32 14h8v8h-8Z" {...ink} />
        <path d="M36 16.5v3" {...ink} />
      </Loop>
      <Loop
        {...props}
        times={[0, 0.5, 0.64, 0.86, 1]}
        animate={{ opacity: [0, 0, 1, 1, 0] }}
        rest={{ opacity: 1 }}
      >
        <circle cx="36" cy="32" r="4" {...ink} />
        <path d="M36 30v2.4M36 34.2h.01" {...ink} />
      </Loop>
    </Frame>
  );
}

export function CirrusIcon(props: IconProps) {
  return (
    <Frame>
      <path d="M10 22h24a5 5 0 0 0 .2-10 7.2 7.2 0 0 0-13.8-1.4A4.6 4.6 0 0 0 10 22Z" {...wash} />
      <DrawPath play={props.play} d="M10 22h24a5 5 0 0 0 .2-10 7.2 7.2 0 0 0-13.8-1.4A4.6 4.6 0 0 0 10 22Z" />
      <Loop
        {...props}
        times={[0, 0.28, 0.46, 0.68, 1]}
        animate={{ x: [0, 3, 3, 0, 0], opacity: [0, 1, 1, 0, 0] }}
        rest={{ x: 3, opacity: 1 }}
      >
        <circle cx="16" cy="30" r="4.5" {...ink} />
        <path d="M19.2 33.2 23 37" {...ink} />
      </Loop>
      <Loop
        {...props}
        times={[0, 0.5, 0.64, 0.86, 1]}
        animate={{ opacity: [0, 0, 1, 1, 0] }}
        rest={{ opacity: 1 }}
      >
        <path d="M26 28h14v10H26Z" {...ink} />
        <path d="M29 33h8" {...ink} />
      </Loop>
    </Frame>
  );
}

export function KarmaIcon(props: IconProps) {
  return (
    <Frame>
      <rect x="5.2" y="5.8" width="37.6" height="36.4" rx="5.2" {...wash} />
      <DrawPath play={props.play} strokeWidth={1.6} d="M10.4 5.8h27.2a5.2 5.2 0 0 1 5.2 5.2v25.6a5.2 5.2 0 0 1-5.2 5.2H10.4a5.2 5.2 0 0 1-5.2-5.2V11a5.2 5.2 0 0 1 5.2-5.2Z" />
      <path d="M24 14.6v4.2M16.4 22.6h3.2M28.4 22.6h3.2M24 26.2v4.2M12.6 26.2 19.6 31M35.4 26.2 28.4 31" {...fine} />
      <rect x="19.1" y="8.6" width="9.8" height="6" rx="1.1" {...washStrong} />
      <DrawPath play={props.play} strokeWidth={1.6} delay={0.05} d="M19.1 8.6h9.8v6h-9.8Z" />
      <circle cx="24" cy="11.6" r="1" fill="currentColor" />
      <rect x="7.6" y="19" width="8.6" height="7.2" rx="1.1" {...wash} />
      <rect x="19.7" y="19" width="8.6" height="7.2" rx="1.1" {...wash} />
      <rect x="31.8" y="19" width="8.6" height="7.2" rx="1.1" {...wash} />
      <DrawPath play={props.play} strokeWidth={1.6} delay={0.08} d="M7.6 19h8.6v7.2H7.6ZM19.7 19h8.6v7.2h-8.6ZM31.8 19h8.6v7.2h-8.6Z" />
      <Loop
        {...props}
        times={[0, 0.28, 0.4, 0.7, 0.84, 1]}
        animate={{ opacity: [0.16, 0.16, 0.42, 0.42, 0.16, 0.16] }}
        rest={{ opacity: 0.16 }}
      >
        <rect x="19.7" y="30.4" width="8.6" height="7.2" rx="1.1" fill="currentColor" />
      </Loop>
      <rect x="19.7" y="30.4" width="8.6" height="7.2" rx="1.1" {...fine} />
      <Loop
        {...props}
        times={[0, 0.3, 0.4, 0.68, 0.78, 1]}
        animate={{ opacity: [0, 0, 1, 1, 0, 0] }}
        rest={{ opacity: 0 }}
      >
        <path d="M23.2 31.9 24.5 33.5 23.1 34.7 25.3 36.2" {...fine} strokeLinecap="butt" />
      </Loop>
      <Loop
        {...props}
        times={[0, 0.12, 0.28, 0.4, 1]}
        animate={{ x: [0, -3.4, -6.4, -6.4, 0], opacity: [0, 1, 1, 0, 0] }}
        rest={{ x: 0, opacity: 0 }}
      >
        <path d="M41.6 34h-6.2" {...fine} />
        <path d="M37.8 32.2 35.4 34l2.4 1.8" {...fine} />
      </Loop>
      <Loop
        {...props}
        times={[0, 0.4, 0.5, 0.62, 1]}
        animate={{ y: [0, -4.2, -8.4, -8.4, 0], opacity: [0, 1, 1, 0, 0] }}
        rest={{ y: 0, opacity: 0 }}
      >
        <circle cx="24" cy="28.2" r="1.25" fill="currentColor" />
      </Loop>
      <Loop
        {...props}
        times={[0, 0.48, 0.58, 0.7, 1]}
        animate={{ y: [0, -3.6, -7.2, -7.2, 0], opacity: [0, 1, 1, 0, 0] }}
        rest={{ y: 0, opacity: 0 }}
      >
        <circle cx="24" cy="17.2" r="1.25" fill="currentColor" />
      </Loop>
      <Loop
        {...props}
        times={[0, 0.56, 0.76, 0.9, 1]}
        animate={{ y: [0, 0, 13.6, 13.6, 0], opacity: [0, 0, 1, 1, 0] }}
        rest={{ y: 13.6, opacity: 0 }}
      >
        <path d="M24 15.4v3.4" {...fine} />
      </Loop>
      <Loop
        {...props}
        times={[0, 0.8, 0.92, 1]}
        animate={{ opacity: [0, 0, 1, 0], scale: [0.78, 0.78, 1, 0.78] }}
        rest={{ opacity: 1, scale: 1 }}
      >
        <path d="M21.6 34.2 23.2 35.8 26.4 32.2" {...fine} />
      </Loop>
    </Frame>
  );
}

export function SpectraIcon(props: IconProps) {
  return (
    <Frame>
      <circle cx="22" cy="22" r="13" {...wash} />
      <DrawPath play={props.play} d="M22 9a13 13 0 1 1 0 26 13 13 0 0 1 0-26Z" />
      <DrawPath play={props.play} delay={0.06} d="M22 15a7 7 0 1 1 0 14 7 7 0 0 1 0-14Z" />
      <Loop
        {...props}
        times={[0, 0.3, 0.55, 0.8, 1]}
        animate={{ rotate: [0, 40, 80, 120, 0] }}
        rest={{ rotate: 40 }}
      >
        <path d="M22 22 32 14" {...ink} />
        <circle cx="22" cy="22" r="1.5" fill="currentColor" />
      </Loop>
      <Loop
        {...props}
        times={[0, 0.52, 0.66, 0.88, 1]}
        animate={{ opacity: [0, 0, 1, 1, 0] }}
        rest={{ opacity: 1 }}
      >
        <path d="M32 32h9v8h-9Z" {...ink} />
        <path d="M34.5 36h4" {...ink} />
      </Loop>
    </Frame>
  );
}

export function AegisIcon(props: IconProps) {
  return (
    <Frame>
      <path d="M10 10h16l6 6v22H10Z" {...wash} />
      <DrawPath play={props.play} d="M10 10h16l6 6v22H10Z" />
      <DrawPath play={props.play} delay={0.06} d="M26 10v6h6" />
      <DrawPath play={props.play} delay={0.1} d="M14 22h10M14 27h7" />
      <Loop
        {...props}
        times={[0, 0.3, 0.48, 0.72, 1]}
        animate={{ opacity: [0, 1, 1, 0, 0] }}
        rest={{ opacity: 1 }}
      >
        <path d="M30 22 36 24.2v3.6c0 2.4-2 4-6 5-4-1-6-2.6-6-5v-3.6Z" {...ink} />
      </Loop>
      <Loop
        {...props}
        times={[0, 0.54, 0.68, 0.9, 1]}
        animate={{ opacity: [0, 0, 1, 1, 0] }}
        rest={{ opacity: 1 }}
      >
        <path d="M28 36.5 30.5 39 36 32.5" {...ink} />
      </Loop>
    </Frame>
  );
}

export function AetherIcon(props: IconProps) {
  return (
    <Frame>
      <rect x="7" y="12" width="18" height="24" rx="2" {...wash} />
      <DrawPath play={props.play} d="M7 12h18v24H7Z" />
      <DrawPath play={props.play} delay={0.06} d="M11 18h10M11 23h7" />
      <Loop
        {...props}
        times={[0, 0.28, 0.46, 0.68, 1]}
        animate={{ opacity: [0, 1, 1, 0, 0] }}
        rest={{ opacity: 1 }}
      >
        <path d="M30 14h10v8H30Z" {...ink} />
        <path d="M32.5 18h5" {...ink} />
      </Loop>
      <Loop
        {...props}
        times={[0, 0.5, 0.64, 0.86, 1]}
        animate={{ opacity: [0, 0, 1, 1, 0] }}
        rest={{ opacity: 1 }}
      >
        <path d="M30 28h10v8H30Z" {...ink} />
        <path d="M32.5 32 34.5 34 38 29.5" {...ink} />
      </Loop>
    </Frame>
  );
}

export function ChaffIcon(props: IconProps) {
  return (
    <Frame>
      <DrawPath play={props.play} d="M7 14h14M7 22h10M7 30h14" />
      <Loop
        {...props}
        times={[0, 0.28, 0.46, 0.68, 1]}
        animate={{ x: [0, 3, 3, 0, 0], opacity: [0.3, 1, 1, 0.3, 0.3] }}
        rest={{ x: 3, opacity: 1 }}
      >
        <circle cx="32" cy="16" r="4" {...ink} />
        <path d="M26.5 28c1.4-3 3.2-4.4 5.5-4.4s4.1 1.4 5.5 4.4" {...ink} />
      </Loop>
      <Loop
        {...props}
        times={[0, 0.5, 0.64, 0.86, 1]}
        animate={{ opacity: [0, 0, 1, 1, 0] }}
        rest={{ opacity: 1 }}
      >
        <path d="M28 34h12v6H28Z" {...ink} />
        <path d="M31 37h6" {...ink} />
      </Loop>
    </Frame>
  );
}

export function ShieldFallbackIcon(props: IconProps) {
  return (
    <Frame>
      <path d="M24 8 37 13v9.4c0 7.4-5 12.4-13 14.8C16 34.8 11 29.8 11 22.4V13Z" {...wash} />
      <DrawPath play={props.play} d="M24 8 37 13v9.4c0 7.4-5 12.4-13 14.8C16 34.8 11 29.8 11 22.4V13Z" />
      <Beat {...props} hoverMotion={{ scale: [1, 1.06, 1] }} idleMotion={{ y: [0, -1.5, 0] }}>
        <path d="M18 24h12" {...ink} />
        <path d="M21 20.5 24 24l-3 3.5" {...ink} />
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
      <path d="M12 28h22a5.2 5.2 0 0 0 .2-10.4 7.2 7.2 0 0 0-13.8-1.5A4.8 4.8 0 0 0 12 28Z" {...wash} />
      <DrawPath play={props.play} d="M12 28h22a5.2 5.2 0 0 0 .2-10.4 7.2 7.2 0 0 0-13.8-1.5A4.8 4.8 0 0 0 12 28Z" />
      <Beat {...props} hoverMotion={{ y: [0, -2, 0] }} idleMotion={{ y: [0, -1.5, 0] }}>
        <path d="M18 33h12" {...ink} />
      </Beat>
    </Frame>
  );
}

export function ContainerFallbackIcon(props: IconProps) {
  return (
    <Frame>
      <path d="M12 18 24 12l12 6v16l-12 6-12-6Z" {...wash} />
      <DrawPath play={props.play} d="M12 18 24 12l12 6v16l-12 6-12-6Z" />
      <DrawPath play={props.play} delay={0.08} d="M12 18l12 6 12-6M24 24v16" />
      <Beat {...props} hoverMotion={{ y: [0, -1.5, 0] }} idleMotion={{ y: [0, -1, 0] }}>
        <path d="M18 28h4" {...ink} />
      </Beat>
    </Frame>
  );
}

export function LumeIcon(props: IconProps) {
  return (
    <Frame>
      <path d="M10 8h16l6 6v26H10Z" {...wash} />
      <DrawPath play={props.play} d="M10 8h16l6 6v26H10Z" />
      <DrawPath play={props.play} delay={0.06} d="M26 8v6h6" />
      <DrawPath play={props.play} delay={0.1} d="M15 20h12M15 25h8" />
      <Loop
        {...props}
        times={[0, 0.3, 0.5, 0.74, 1]}
        animate={{ y: [0, 6, 6, 0, 0], opacity: [0.3, 1, 1, 0.3, 0.3] }}
        rest={{ y: 6, opacity: 1 }}
      >
        <path d="M13 28h18" {...ink} />
      </Loop>
      <Loop
        {...props}
        times={[0, 0.52, 0.66, 0.88, 1]}
        animate={{ opacity: [0, 0, 1, 1, 0] }}
        rest={{ opacity: 1 }}
      >
        <circle cx="32" cy="34" r="4" {...ink} />
        <path d="M35 37 39 41" {...ink} />
      </Loop>
    </Frame>
  );
}

export function McpAuditorIcon(props: IconProps) {
  return (
    <Frame>
      <rect x="6" y="14" width="15" height="18" rx="2" {...wash} />
      <rect x="27" y="14" width="15" height="18" rx="2" {...washStrong} />
      <DrawPath play={props.play} d="M6 14h15v18H6ZM27 14h15v18H27Z" />
      <DrawPath play={props.play} delay={0.06} d="M10 23h7M31 20h7M31 25h5" />
      <Loop
        {...props}
        times={[0, 0.3, 0.48, 0.72, 1]}
        animate={{ opacity: [0, 1, 1, 0, 0] }}
        rest={{ opacity: 1 }}
      >
        <path d="M22 23h4" {...ink} />
      </Loop>
      <Loop
        {...props}
        times={[0, 0.5, 0.64, 0.86, 1]}
        animate={{ opacity: [0, 0, 1, 1, 0] }}
        rest={{ opacity: 1 }}
      >
        <path d="M31 34.5 34 37.5 41 29.5" {...ink} />
        <path d="M10 34.5 13.5 38M13.5 34.5 10 38" {...ink} />
      </Loop>
    </Frame>
  );
}

export function AwsIrPackIcon(props: IconProps) {
  return (
    <Frame>
      <path d="M8 20h22a4.6 4.6 0 0 0 .2-9.2 6.6 6.6 0 0 0-12.6-1.2A4.2 4.2 0 0 0 8 20Z" {...wash} />
      <DrawPath play={props.play} d="M8 20h22a4.6 4.6 0 0 0 .2-9.2 6.6 6.6 0 0 0-12.6-1.2A4.2 4.2 0 0 0 8 20Z" />
      <DrawPath play={props.play} delay={0.06} d="M12 26h18v12H12Z" />
      <DrawPath play={props.play} delay={0.1} d="M16 30h10M16 34h6" />
      <Loop
        {...props}
        times={[0, 0.28, 0.46, 0.68, 1]}
        animate={{ opacity: [0, 1, 1, 0, 0] }}
        rest={{ opacity: 1 }}
      >
        <path d="M34 12v5" {...ink} />
        <circle cx="34" cy="20" r="1.4" fill="currentColor" />
      </Loop>
      <Loop
        {...props}
        times={[0, 0.52, 0.66, 0.88, 1]}
        animate={{ opacity: [0, 0, 1, 1, 0] }}
        rest={{ opacity: 1 }}
      >
        <path d="M32 30.5 35 33.5 42 25.5" {...ink} />
      </Loop>
    </Frame>
  );
}

export function ToolFallbackIcon(props: IconProps) {
  return (
    <Frame>
      <DrawPath play={props.play} d="M16 30 30 16" />
      <DrawPath play={props.play} delay={0.08} d="M28 12h6v6" />
      <Beat {...props} hoverMotion={{ rotate: [0, 12, 0] }} idleMotion={{ rotate: [0, 8, 0] }}>
        <path d="M14 32h6v4h-6Z" {...ink} />
      </Beat>
    </Frame>
  );
}

export function AgentFallbackIcon(props: IconProps) {
  return (
    <Frame>
      <Beat {...props} hoverMotion={{ scale: [1, 1.08, 1] }} idleMotion={{ y: [0, -1.5, 0] }}>
        <AgentBot x={13} y={16} w={22} h={18} />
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
  lume: LumeIcon,
  "mcp-auditor": McpAuditorIcon,
  "aws-ir-pack": AwsIrPackIcon,
  tool: ToolFallbackIcon,
  shield: ShieldFallbackIcon,
  network: NetworkFallbackIcon,
  cloud: CloudFallbackIcon,
  container: ContainerFallbackIcon,
  agent: AgentFallbackIcon,
};
