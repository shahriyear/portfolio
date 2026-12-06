import { useEffect, useState } from "react";
import { useInView, useReducedMotion } from "@/hooks/use-motion";

// Splits "~300M" into "~", 300, "M". Values with more than one number ("10% → 0.5%") aren't animated.
function parse(value) {
  const match = /^([^\d]*)(\d+(?:\.\d+)?)([^\d]*)$/.exec(value);
  if (!match) return null;
  const [, prefix, number, suffix] = match;
  const decimals = number.includes(".") ? number.split(".")[1].length : 0;
  return { prefix, target: parseFloat(number), suffix, decimals };
}

/**
 * Shows the real value from the start, so screen readers, print and page captures get it.
 * Counts up from zero only once the number scrolls into view.
 */
export function CountUp({ value, duration = 1400 }) {
  const parsed = parse(value);
  const [ref, inView] = useInView();
  const reduced = useReducedMotion();
  const [progress, setProgress] = useState(1);

  useEffect(() => {
    if (!parse(value) || !inView || reduced) return;
    let frame;
    const start = performance.now();
    const tick = (now) => {
      const t = Math.min((now - start) / duration, 1);
      setProgress(1 - Math.pow(1 - t, 3)); // ease-out cubic
      if (t < 1) frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [value, inView, reduced, duration]);

  if (!parsed || reduced) return <span ref={ref}>{value}</span>;

  const current = (parsed.target * progress).toFixed(parsed.decimals);
  return (
    <span ref={ref} className="tabular-nums">
      <span className="sr-only">{value}</span>
      <span aria-hidden="true">
        {parsed.prefix}
        {current}
        {parsed.suffix}
      </span>
    </span>
  );
}
