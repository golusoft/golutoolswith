"use client";

import { useMemo, useState } from "react";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { StatPill } from "./_shared";

export default function EmiCalculator() {
  const [principal, setPrincipal] = useState(2_500_000);
  const [rate, setRate] = useState(8.5);
  const [years, setYears] = useState(20);

  const result = useMemo(() => {
    const n = years * 12;
    const r = rate / 12 / 100;
    if (n <= 0 || r <= 0 || principal <= 0) {
      return { emi: 0, total: 0, interest: 0 };
    }
    const pow = Math.pow(1 + r, n);
    const emi = (principal * r * pow) / (pow - 1);
    const total = emi * n;
    const interest = total - principal;
    return { emi, total, interest };
  }, [principal, rate, years]);

  const fmt = (n: number) =>
    new Intl.NumberFormat("en-IN", { maximumFractionDigits: 0 }).format(Math.round(n));

  const interestPct = result.total ? (result.interest / result.total) * 100 : 0;

  return (
    <div className="space-y-5">
      <div className="grid gap-3 sm:grid-cols-3">
        <div>
          <Label className="text-xs">Loan amount</Label>
          <Input
            type="number"
            value={principal}
            onChange={(e) => setPrincipal(parseFloat(e.target.value) || 0)}
            className="mt-2"
          />
        </div>
        <div>
          <Label className="text-xs">Annual interest rate (%)</Label>
          <Input
            type="number"
            step={0.1}
            value={rate}
            onChange={(e) => setRate(parseFloat(e.target.value) || 0)}
            className="mt-2"
          />
        </div>
        <div>
          <Label className="text-xs">Tenure (years)</Label>
          <Input
            type="number"
            value={years}
            onChange={(e) => setYears(parseFloat(e.target.value) || 0)}
            className="mt-2"
          />
        </div>
      </div>

      <div className="rounded-2xl border border-border/60 bg-gradient-to-br from-primary/5 to-blue-500/5 p-6 text-center">
        <p className="text-sm uppercase tracking-wide text-muted-foreground">
          Monthly EMI
        </p>
        <p className="mt-2 text-4xl font-bold tracking-tight">₹ {fmt(result.emi)}</p>
      </div>

      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
        <StatPill label="Total payable" value={`₹ ${fmt(result.total)}`} />
        <StatPill label="Total interest" value={`₹ ${fmt(result.interest)}`} />
        <StatPill label="Interest share" value={`${interestPct.toFixed(1)}%`} />
      </div>

      <div className="rounded-xl border border-border/60 bg-muted/20 p-4 text-xs text-muted-foreground">
        Formula: <code>EMI = P × r × (1+r)<sup>n</sup> / ((1+r)<sup>n</sup> − 1)</code>, where r is monthly rate and n is months.
      </div>
    </div>
  );
}
