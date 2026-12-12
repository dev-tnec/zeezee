// Minimal class joiner. The landing uses only distinct utility classes, so
// plain concatenation is enough - no tailwind-merge dependency needed.
export function cn(...parts: Array<string | false | null | undefined>) {
  return parts.filter(Boolean).join(" ");
}
