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
      data-reveal=""
      className={cn(
        "transition-[opacity,translate] duration-700 ease-[cubic-bezier(0.22,1,0.36,1)]",
        shown ? "translate-y-0 opacity-100" : "translate-y-5 opacity-0",
        className,
      )}
      style={{ transitionDelay: `${delay}ms`, ...style }}
      {...props}
    >
      {children}
    </Tag>
  );
}

/**
 * Fades its children in as soon as the page paints, for content that is already on screen.
 * Pure CSS, so it doesn't wait for scroll detection to run.
 */
export function FadeIn({ as: Tag = "div", delay = 0, className, style, children, ...props }) {
  return (
    <Tag className={cn("fade-up", className)} style={{ animationDelay: `${delay}ms`, ...style }} {...props}>
      {children}
    </Tag>
  );
}
