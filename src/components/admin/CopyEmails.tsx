"use client";

import { useState } from "react";
import { Check, Copy } from "lucide-react";

export function CopyEmails({ emails }: { emails: string[] }) {
  const [done, setDone] = useState(false);
  return (
    <button
      onClick={() => {
        navigator.clipboard.writeText([...new Set(emails)].join(", "));
        setDone(true);
        setTimeout(() => setDone(false), 1500);
      }}
      className="inline-flex items-center gap-1.5 rounded-lg border border-white/10 px-4 py-2.5 text-sm text-white/80 hover:bg-white/5"
    >
      {done ? <Check className="size-4 text-teal" /> : <Copy className="size-4" />}
      {done ? "Copied" : "Copy all emails"}
    </button>
  );
}
