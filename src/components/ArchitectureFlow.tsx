import { Fragment } from "react";
import { ChevronRight, ChevronDown } from "lucide-react";
import type { FlowNode } from "@/data/agenticArchitectureFlows";

interface ArchitectureFlowProps {
  nodes: FlowNode[];
  color: string;
}

const GATE = "hsl(36 42% 58%)";

/** Compact icon flow: horizontal on wide panels, vertical list on narrow ones. */
const ArchitectureFlow = ({ nodes, color }: ArchitectureFlowProps) => (
  <ol className="flex flex-col gap-1.5 xl:flex-row xl:items-stretch xl:gap-1" aria-label="Architecture flow">
    {nodes.map((node, i) => {
      const accent = node.kind === "gate" ? GATE : color;
      const Icon = node.icon;
      return (
        <Fragment key={node.label}>
          <li
            className="flex items-center gap-3 border border-border bg-card px-3 py-2.5 xl:min-w-0 xl:flex-1 xl:flex-col xl:gap-2 xl:px-1.5 xl:py-3 xl:text-center"
            style={node.kind === "gate" ? { borderStyle: "dashed" } : undefined}
          >
            <span className="flex h-9 w-9 shrink-0 items-center justify-center border border-border">
              <Icon className="h-[18px] w-[18px]" style={{ color: accent }} strokeWidth={1.75} />
            </span>
            <span className="flex min-w-0 flex-col">
              <span className="text-[13px] font-medium leading-tight text-foreground xl:text-[11.5px]">{node.label}</span>
              {node.sub && (
                <span className="mt-0.5 text-xs leading-snug text-muted-foreground xl:text-[10.5px]">{node.sub}</span>
              )}
            </span>
          </li>
          {i < nodes.length - 1 && (
            <li aria-hidden className="flex shrink-0 items-center justify-center text-muted-foreground">
              <ChevronDown className="h-4 w-4 xl:hidden" />
              <ChevronRight className="hidden h-3.5 w-3.5 xl:block" />
            </li>
          )}
        </Fragment>
      );
    })}
  </ol>
);

export default ArchitectureFlow;
