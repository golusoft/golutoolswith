import { cn } from "@/lib/utils";

interface AdSlotProps {
  slot: string;
  className?: string;
}

/**
 * Reserved AdSense / affiliate ad placement.
 *
 * In production, swap the inner placeholder for an <ins className="adsbygoogle" />
 * with your data-ad-client / data-ad-slot. Reserving the box prevents CLS.
 */
export function AdSlot({ slot, className }: AdSlotProps) {
  // Hide entirely in dev so we don't see ugly placeholders during local work.
  if (process.env.NODE_ENV !== "production" && !process.env.NEXT_PUBLIC_ADSENSE_CLIENT) {
    return null;
  }
  return (
    <div
      data-ad-slot={slot}
      className={cn(
        "min-h-[120px] rounded-xl border border-dashed border-border/60 bg-muted/20",
        className,
      )}
    >
      {/* AdSense ins markup goes here */}
    </div>
  );
}
