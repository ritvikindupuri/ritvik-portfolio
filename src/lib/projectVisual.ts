import { demoForGithub } from "@/data/projectDemos";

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

export function projectVisual(title: string, github?: string | null, imageUrl?: string | null) {
  if (imageUrl) {
    return { src: imageUrl, kind: "image" as const };
  }

  const demo = demoForGithub(github);
  if (demo?.poster) {
    return { src: demo.poster, kind: "poster" as const };
  }

  const lower = title.toLowerCase();
  const logo = LOGO_BY_KEYWORD.find(([keyword]) => lower.includes(keyword))?.[1];
  if (logo) {
    return { src: logo, kind: "logo" as const };
  }

  return null;
}
