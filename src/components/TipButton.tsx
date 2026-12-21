"use client";

import { useState } from "react";
import { Check, Copy, ExternalLink } from "lucide-react";
import { getTipAction } from "@/lib/tips";
import type { TipLink } from "@/lib/types";

export function TipButton({ tip }: { tip: TipLink }) {
  const [copied, setCopied] = useState(false);
  const action = getTipAction(tip);

  async function handleCopy() {
    await navigator.clipboard.writeText(action.value);
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  }

  if (action.kind === "link") {
    return (
      <a
        href={action.value}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex items-center gap-1 rounded-md border border-zinc-700 bg-zinc-900 px-2.5 py-1 text-xs font-medium text-zinc-200 transition hover:border-zinc-500 hover:bg-zinc-800"
      >
        <span>Tip {action.label}</span>
        <ExternalLink className="h-3 w-3" />
      </a>
    );
  }

  return (
    <button
      type="button"
      onClick={handleCopy}
      className="inline-flex items-center gap-1 rounded-md border border-zinc-700 bg-zinc-900 px-2.5 py-1 text-xs font-medium text-zinc-200 transition hover:border-zinc-500 hover:bg-zinc-800"
    >
      {copied ? <Check className="h-3 w-3 text-emerald-400" /> : <Copy className="h-3 w-3" />}
      <span>{copied ? "Copied" : `Copy ${action.label}`}</span>
    </button>
  );
}