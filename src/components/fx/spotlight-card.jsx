import { Card } from "@/components/ui/card";
import { cn } from "@/lib/utils";

/** A shadcn Card with a soft highlight that follows the cursor, and a small lift on hover. */
export function SpotlightCard({ className, ...props }) {
  const onPointerMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty("--x", `${e.clientX - rect.left}px`);
    e.currentTarget.style.setProperty("--y", `${e.clientY - rect.top}px`);
  };

  return (
    <Card
      onPointerMove={onPointerMove}
      className={cn(
        "spotlight h-full bg-card/70 backdrop-blur-sm transition-[translate,box-shadow] duration-300 hover:-translate-y-0.5 hover:shadow-lg hover:shadow-brand/5",
        className,
      )}
      {...props}
    />
  );
}
