"use client";

import { useState } from "react";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { CopyButton } from "./_shared";

const transforms: { name: string; fn: (s: string) => string }[] = [
  { name: "UPPERCASE", fn: (s) => s.toUpperCase() },
  { name: "lowercase", fn: (s) => s.toLowerCase() },
  { name: "Title Case", fn: (s) => s.replace(/\w\S*/g, (w) => w[0].toUpperCase() + w.slice(1).toLowerCase()) },
  { name: "Sentence case", fn: (s) => s.toLowerCase().replace(/(^|[.!?]\s+)([a-z])/g, (_, p, c) => p + c.toUpperCase()) },
  { name: "camelCase", fn: (s) => s.toLowerCase().replace(/[^a-z0-9]+(\w)/g, (_, c) => c.toUpperCase()) },
  { name: "PascalCase", fn: (s) => s.toLowerCase().replace(/(^|[^a-z0-9]+)(\w)/g, (_, _p, c) => c.toUpperCase()) },
  { name: "snake_case", fn: (s) => s.toLowerCase().replace(/[^a-z0-9]+/g, "_").replace(/^_|_$/g, "") },
  { name: "kebab-case", fn: (s) => s.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "") },
  { name: "iNVERSE cASE", fn: (s) => Array.from(s).map((c) => c === c.toUpperCase() ? c.toLowerCase() : c.toUpperCase()).join("") },
];

export default function CaseConverter() {
  const [text, setText] = useState("");
  const [active, setActive] = useState(0);

  const out = transforms[active].fn(text);

  return (
    <div className="space-y-5">
      <Textarea
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder="Type or paste text…"
        className="min-h-[160px]"
      />

      <div className="flex flex-wrap gap-2">
        {transforms.map((t, i) => (
          <Button
            key={t.name}
            variant={active === i ? "default" : "outline"}
            size="sm"
            onClick={() => setActive(i)}
          >
            {t.name}
          </Button>
        ))}
      </div>

      <div>
        <div className="mb-2 flex items-center justify-between">
          <span className="text-sm font-medium">{transforms[active].name}</span>
          <CopyButton text={out} />
        </div>
        <Textarea value={out} readOnly className="min-h-[160px]" />
      </div>
    </div>
  );
}
