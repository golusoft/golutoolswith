"use client";

import { useMemo, useState } from "react";
import { Textarea } from "@/components/ui/textarea";
import { StatPill, CopyButton } from "./_shared";
import { Button } from "@/components/ui/button";

export default function WordCounter() {
  const [text, setText] = useState("");

  const stats = useMemo(() => {
    const trimmed = text.trim();
    const words = trimmed ? trimmed.split(/\s+/).length : 0;
    const chars = text.length;
    const charsNoSpace = text.replace(/\s/g, "").length;
    const sentences = trimmed ? (trimmed.match(/[^.!?]+[.!?]+/g) || [trimmed]).length : 0;
    const paragraphs = trimmed ? trimmed.split(/\n\s*\n/).filter(Boolean).length : 0;
    const lines = text ? text.split(/\n/).length : 0;
    const reading = Math.max(1, Math.round(words / 220));
    const speaking = Math.max(1, Math.round(words / 130));
    return { words, chars, charsNoSpace, sentences, paragraphs, lines, reading, speaking };
  }, [text]);

  return (
    <div className="space-y-5">
      <Textarea
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder="Type or paste text here…"
        className="min-h-[260px] text-base"
      />

      <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
        <StatPill label="Words" value={stats.words.toLocaleString()} />
        <StatPill label="Characters" value={stats.chars.toLocaleString()} />
        <StatPill label="No spaces" value={stats.charsNoSpace.toLocaleString()} />
        <StatPill label="Sentences" value={stats.sentences.toLocaleString()} />
        <StatPill label="Paragraphs" value={stats.paragraphs.toLocaleString()} />
        <StatPill label="Lines" value={stats.lines.toLocaleString()} />
        <StatPill label="Reading time" value={`${stats.reading} min`} />
        <StatPill label="Speaking time" value={`${stats.speaking} min`} />
      </div>

      <div className="flex gap-2">
        <CopyButton text={text} label="Copy text" />
        <Button variant="outline" onClick={() => setText("")}>Clear</Button>
      </div>
    </div>
  );
}
