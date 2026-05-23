"use client";

import { useMemo, useState } from "react";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { StatPill } from "./_shared";

function diff(from: Date, to: Date) {
  let y = to.getFullYear() - from.getFullYear();
  let m = to.getMonth() - from.getMonth();
  let d = to.getDate() - from.getDate();
  if (d < 0) {
    m--;
    const prev = new Date(to.getFullYear(), to.getMonth(), 0);
    d += prev.getDate();
  }
  if (m < 0) {
    y--;
    m += 12;
  }
  return { y, m, d };
}

export default function AgeCalculator() {
  const [dob, setDob] = useState("2000-01-01");
  const [target, setTarget] = useState(() => new Date().toISOString().slice(0, 10));

  const result = useMemo(() => {
    const a = new Date(dob);
    const b = new Date(target);
    if (isNaN(a.getTime()) || isNaN(b.getTime()) || b < a) return null;
    const { y, m, d } = diff(a, b);
    const ms = b.getTime() - a.getTime();
    const days = Math.floor(ms / 86_400_000);
    const hours = Math.floor(ms / 3_600_000);
    const minutes = Math.floor(ms / 60_000);
    const weeks = Math.floor(days / 7);
    const months = y * 12 + m;
    const dayName = a.toLocaleDateString("en-US", { weekday: "long" });
    return { y, m, d, days, hours, minutes, weeks, months, dayName };
  }, [dob, target]);

  return (
    <div className="space-y-5">
      <div className="grid gap-3 sm:grid-cols-2">
        <div>
          <Label className="text-xs">Date of birth</Label>
          <Input type="date" value={dob} onChange={(e) => setDob(e.target.value)} className="mt-2" />
        </div>
        <div>
          <Label className="text-xs">Calculate as of</Label>
          <Input type="date" value={target} onChange={(e) => setTarget(e.target.value)} className="mt-2" />
        </div>
      </div>

      {!result ? (
        <p className="text-sm text-muted-foreground">Enter a valid date of birth.</p>
      ) : (
        <>
          <div className="rounded-2xl border border-border/60 bg-gradient-to-br from-primary/5 to-blue-500/5 p-6 text-center">
            <p className="text-sm uppercase tracking-wide text-muted-foreground">You are</p>
            <p className="mt-2 text-4xl font-bold tracking-tight">
              {result.y} years, {result.m} months, {result.d} days
            </p>
            <p className="mt-2 text-sm text-muted-foreground">Born on a {result.dayName}.</p>
          </div>

          <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
            <StatPill label="Total months" value={result.months.toLocaleString()} />
            <StatPill label="Total weeks" value={result.weeks.toLocaleString()} />
            <StatPill label="Total days" value={result.days.toLocaleString()} />
            <StatPill label="Total hours" value={result.hours.toLocaleString()} />
            <StatPill label="Total minutes" value={result.minutes.toLocaleString()} />
          </div>
        </>
      )}
    </div>
  );
}
