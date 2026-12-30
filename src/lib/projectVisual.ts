const LOGO_BY_KEYWORD: Array<[string, string]> = [
  ["cloudpilot", "/project-logos/cloudpilot.png"],
  ["strata", "/project-logos/strata.png"],
  ["cirrus", "/project-logos/cirrus.png"],
  ["aegis", "/project-logos/aegis.png?v=3"],
  ["threatlens", "/project-logos/threatlens.png"],
  ["aether", "/project-logos/aether.png"],
  ["spectra", "/project-logos/spectra.png"],
  ["containment", "/project-logos/containment.png"],
  ["karma", "/project-logos/karma.png"],
  ["chaff", "/project-logos/chaff.png"],
  ["traceveil", "/project-logos/traceveil.png"],
];

export function projectInitials(title: string) {
  const words = title
    .split(/[:\s/&-]+/)
    .map((word) => word.replace(/[^A-Za-z0-9]/g, ""))
    .filter(Boolean);
  const first = words[0]?.[0] ?? "P";
  const second = words[1]?.[0] ?? words[0]?.[1] ?? "";
  return `${first}${second}`.toUpperCase();
}

export function projectVisual(title: string) {
  const lower = title.toLowerCase();
  const logo = LOGO_BY_KEYWORD.find(([keyword]) => lower.includes(keyword))?.[1];
  if (logo) {
    return { src: logo, kind: "logo" as const };
  }

  return { kind: "mark" as const, initials: projectInitials(title) };
}
