import * as React from "react";

export function AdminPageShell({
  title,
  description,
  children,
}: {
  title: string;
  description?: string;
  children: React.ReactNode;
}) {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">{title}</h1>
        {description && (
          <p className="mt-1 text-sm text-muted-foreground">{description}</p>
        )}
      </div>
      {children}
    </div>
  );
}

export function ConnectCard({
  service,
  description,
  envKey,
}: {
  service: string;
  description: string;
  envKey: string;
}) {
  return (
    <div className="rounded-2xl border border-dashed border-border/60 bg-muted/20 p-6">
      <h3 className="text-base font-semibold">Connect {service}</h3>
      <p className="mt-2 max-w-xl text-sm text-muted-foreground">{description}</p>
      <div className="mt-4 inline-flex items-center gap-2 rounded-md border border-border/60 bg-background px-3 py-1.5 font-mono text-xs">
        {envKey}
      </div>
    </div>
  );
}
