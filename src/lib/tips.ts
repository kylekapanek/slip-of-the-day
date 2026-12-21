import type { TipLink } from "./types";

export function getTipAction(tip: TipLink): {
  kind: "link" | "copy";
  value: string;
  label: string;
} {
  const raw = tip.handle_or_url.trim();
  const label = tip.label || tip.provider;

  if (raw.startsWith("http://") || raw.startsWith("https://")) {
    return { kind: "link", value: raw, label };
  }

  const clean = raw.replace(/^@/, "");
  switch (tip.provider) {
    case "venmo":
      return { kind: "link", value: `https://venmo.com/${clean}`, label };
    case "cashapp":
      return { kind: "link", value: `https://cash.app/$${clean}`, label };
    case "paypal":
      return { kind: "link", value: `https://paypal.me/${clean}`, label };
    case "buymeacoffee":
      return { kind: "link", value: `https://buymeacoffee.com/${clean}`, label };
    default:
      return { kind: "copy", value: raw, label };
  }
}
