import { useInView, useReducedMotion } from "@/hooks/use-motion";
import { cn } from "@/lib/utils";

/** Fades and lifts its children in the first time they scroll into view. */
export function Reveal({ as: Tag = "div", delay = 0, className, style, children, ...props }) {
  const [ref, inView] = useInView();
  const reduced = useReducedMotion();
  const shown = inView || reduced;

  return (
    <Tag
      ref={ref}
      className={cn(
        "transition-[opacity,translate,filter] duration-700 ease-[cubic-bezier(0.22,1,0.36,1)]",
        shown ? "translate-y-0 opacity-100 blur-0" : "translate-y-5 opacity-0 blur-[3px]",
        className,
      )}
      style={{ transitionDelay: `${delay}ms`, ...style }}
      {...props}
    >
      {children}
    </Tag>
  );
}
