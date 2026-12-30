export function skillLogoSrc(name: string, src: string) {
  return name.trim().toLowerCase() === "tines" ? "/uploads/tines-logo.png" : src;
}

export function skillLogoClass(name: string, base: string) {
  const key = name.trim().toLowerCase();
  if (key === "snort") return `${base} scale-[1.55]`;
  if (key === "tines") return `${base} rounded-[4px]`;
  return base;
}

export function skillLogoIsImage(src: string) {
  return src.startsWith("data:") || src.startsWith("/");
}
