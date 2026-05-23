import * as React from "react";
import Link from "next/link";
import { slugify } from "@/lib/utils";

/**
 * A small, dependency-free Markdown renderer designed for our blog posts.
 * Supports: headings, paragraphs, fenced code, ordered/unordered lists,
 * blockquotes, inline code, bold, italic, and [text](url) links (internal
 * links route via next/link automatically).
 *
 * Why hand-rolled?  Avoids pulling in markdown / MDX deps for ~200 lines of
 * markup, keeps the JS bundle tiny, and lets us inject our own Link element
 * for instant navigation.
 */

interface Heading {
  id: string;
  text: string;
  level: 2 | 3;
}

export function extractHeadings(body: string): Heading[] {
  const out: Heading[] = [];
  for (const raw of body.split("\n")) {
    const m2 = raw.match(/^##\s+(.+)$/);
    const m3 = raw.match(/^###\s+(.+)$/);
    if (m2) out.push({ id: slugify(m2[1]), text: m2[1], level: 2 });
    else if (m3) out.push({ id: slugify(m3[1]), text: m3[1], level: 3 });
  }
  return out;
}

function renderInline(line: string, key: string): React.ReactNode {
  // [text](url)
  // **bold**, *italic*, `code`
  const parts: React.ReactNode[] = [];
  let i = 0;
  let buf = "";
  const flush = () => {
    if (buf) {
      parts.push(buf);
      buf = "";
    }
  };

  while (i < line.length) {
    const c = line[i];
    if (c === "[") {
      const end = line.indexOf("](", i);
      const close = end >= 0 ? line.indexOf(")", end) : -1;
      if (end > 0 && close > end) {
        flush();
        const text = line.slice(i + 1, end);
        const url = line.slice(end + 2, close);
        const isInternal = url.startsWith("/") || url.startsWith("#");
        parts.push(
          isInternal ? (
            <Link key={`${key}-l-${i}`} href={url} className="text-primary underline-offset-2 hover:underline">
              {text}
            </Link>
          ) : (
            <a
              key={`${key}-a-${i}`}
              href={url}
              className="text-primary underline-offset-2 hover:underline"
              target="_blank"
              rel="noopener nofollow"
            >
              {text}
            </a>
          ),
        );
        i = close + 1;
        continue;
      }
    }
    if (c === "`") {
      const end = line.indexOf("`", i + 1);
      if (end > i) {
        flush();
        parts.push(
          <code key={`${key}-c-${i}`} className="rounded bg-muted px-1.5 py-0.5 font-mono text-[0.9em]">
            {line.slice(i + 1, end)}
          </code>,
        );
        i = end + 1;
        continue;
      }
    }
    if (c === "*" && line[i + 1] === "*") {
      const end = line.indexOf("**", i + 2);
      if (end > i) {
        flush();
        parts.push(<strong key={`${key}-b-${i}`}>{line.slice(i + 2, end)}</strong>);
        i = end + 2;
        continue;
      }
    }
    if (c === "*") {
      const end = line.indexOf("*", i + 1);
      if (end > i) {
        flush();
        parts.push(<em key={`${key}-i-${i}`}>{line.slice(i + 1, end)}</em>);
        i = end + 1;
        continue;
      }
    }
    buf += c;
    i++;
  }
  flush();
  return parts;
}

export function MarkdownRenderer({ body }: { body: string }) {
  const lines = body.split("\n");
  const blocks: React.ReactNode[] = [];

  let i = 0;
  while (i < lines.length) {
    const line = lines[i];

    // Fenced code block
    if (line.startsWith("```")) {
      const end = lines.indexOf("```", i + 1);
      const code = lines.slice(i + 1, end >= 0 ? end : undefined).join("\n");
      blocks.push(
        <pre key={`p-${i}`} className="my-6 overflow-x-auto rounded-xl border border-border/60 bg-muted/40 p-4">
          <code className="font-mono text-xs">{code}</code>
        </pre>,
      );
      i = end >= 0 ? end + 1 : lines.length;
      continue;
    }

    // Headings
    if (line.startsWith("## ")) {
      const text = line.slice(3);
      blocks.push(
        <h2 key={`h-${i}`} id={slugify(text)} className="mt-12 scroll-mt-24 text-2xl font-bold tracking-tight">
          {text}
        </h2>,
      );
      i++;
      continue;
    }
    if (line.startsWith("### ")) {
      const text = line.slice(4);
      blocks.push(
        <h3 key={`h-${i}`} id={slugify(text)} className="mt-8 scroll-mt-24 text-xl font-semibold">
          {text}
        </h3>,
      );
      i++;
      continue;
    }

    // Blockquote
    if (line.startsWith("> ")) {
      const lines2: string[] = [];
      while (i < lines.length && lines[i].startsWith("> ")) {
        lines2.push(lines[i].slice(2));
        i++;
      }
      blocks.push(
        <blockquote
          key={`q-${i}`}
          className="my-6 border-l-4 border-primary/40 bg-muted/40 px-4 py-3 italic text-foreground/80"
        >
          {renderInline(lines2.join(" "), `q-${i}`)}
        </blockquote>,
      );
      continue;
    }

    // Ordered list
    if (/^\d+\.\s/.test(line)) {
      const items: string[] = [];
      while (i < lines.length && /^\d+\.\s/.test(lines[i])) {
        items.push(lines[i].replace(/^\d+\.\s/, ""));
        i++;
      }
      blocks.push(
        <ol key={`ol-${i}`} className="my-4 list-decimal space-y-2 pl-6 leading-relaxed">
          {items.map((it, j) => (
            <li key={j}>{renderInline(it, `oli-${j}`)}</li>
          ))}
        </ol>,
      );
      continue;
    }

    // Unordered list
    if (line.startsWith("- ")) {
      const items: string[] = [];
      while (i < lines.length && lines[i].startsWith("- ")) {
        items.push(lines[i].slice(2));
        i++;
      }
      blocks.push(
        <ul key={`ul-${i}`} className="my-4 list-disc space-y-2 pl-6 leading-relaxed">
          {items.map((it, j) => (
            <li key={j}>{renderInline(it, `uli-${j}`)}</li>
          ))}
        </ul>,
      );
      continue;
    }

    // Empty line — skip
    if (line.trim() === "") {
      i++;
      continue;
    }

    // Paragraph (collect contiguous non-empty lines)
    const paraLines: string[] = [];
    while (
      i < lines.length &&
      lines[i].trim() !== "" &&
      !/^(##|###|>|-\s|\d+\.\s|```)/.test(lines[i])
    ) {
      paraLines.push(lines[i]);
      i++;
    }
    blocks.push(
      <p key={`pp-${i}`} className="my-4 leading-relaxed text-foreground/85">
        {renderInline(paraLines.join(" "), `pp-${i}`)}
      </p>,
    );
  }

  return <div className="text-base">{blocks}</div>;
}
