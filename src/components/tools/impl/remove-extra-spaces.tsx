"use client";

import { useMemo, useState } from "react";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { CopyButton } from "./_shared";

export default function RemoveExtraSpaces() {
  const [text, setText] = useState("");
  const [trimLines, setTrimLines] = useState(true);
  const [collapseBlankLines, setCollapseBlankLines] = useState(true);
  const [removeAllNewlines, setRemoveAllNewlines] = useState(false);

  const cleaned = useMemo(() => {
    let t = text;
    if (removeAllNewlines) t = t.replace(/\s+/g, " ").trim();
    else {
      t = t.replace(/[ \t]+/g, " ");
      if (trimLines) t = t.split("\n").map((l) => l.trim()).join("\n");
      if (collapseBlankLines) t = t.replace(/\n{3,}/g, "\n\n");
      t = t.trim();
    }
    return t;
  }, [text, trimLines, collapseBlankLines, removeAllNewlines]);

  return (
    <div className="space-y-5">
      <Textarea
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder="Paste messy text here…"
        className="min-h-[180px]"
      />

      <div className="flex flex-wrap gap-4 text-sm">
        <label className="flex items-center gap-2">
          <input type="checkbox" checked={trimLines} onChange={(e) => setTrimLines(e.target.checked)} />
          Trim each line
        </label>
        <label className="flex items-center gap-2">
          <input type="checkbox" checked={collapseBlankLines} onChange={(e) => setCollapseBlankLines(e.target.checked)} />
          Collapse blank lines
        </label>
        <label className="flex items-center gap-2">
          <input type="checkbox" checked={removeAllNewlines} onChange={(e) => setRemoveAllNewlines(e.target.checked)} />
          Remove all line breaks
        </label>
      </div>

      <div>
        <div className="mb-2 flex items-center justify-between">
          <span className="text-sm font-medium">Cleaned</span>
          <CopyButton text={cleaned} />
        </div>
        <Textarea value={cleaned} readOnly className="min-h-[180px]" />
      </div>

      <Button variant="outline" onClick={() => setText("")}>Clear</Button>
    </div>
  );
}
