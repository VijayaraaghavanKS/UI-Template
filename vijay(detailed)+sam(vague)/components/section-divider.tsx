import { cn } from "@/lib/utils";

export function SectionDivider({
  glyph = "❋",
  className
}: {
  glyph?: string;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "container flex items-center gap-6 text-ink-soft/60",
        className
      )}
    >
      <span className="hairline flex-1" />
      <span className="font-serif text-base italic">{glyph}</span>
      <span className="hairline flex-1" />
    </div>
  );
}
