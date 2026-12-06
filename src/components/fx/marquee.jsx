import { cn } from "@/lib/utils";

/** An endlessly scrolling row. Content is rendered twice and the track moves by half its width. */
export function Marquee({ items, className }) {
  return (
    <div className={cn("marquee mask-fade-x overflow-hidden", className)}>
      <div className="marquee-track flex w-max">
        {[0, 1].map((copy) => (
          <ul key={copy} aria-hidden={copy === 1} className="flex shrink-0 items-center">
            {items.map((item) => (
              <li
                key={item}
                className="flex items-center gap-3 px-5 font-mono text-sm whitespace-nowrap text-muted-foreground"
              >
                <span className="size-1 rounded-full bg-brand/60" />
                {item}
              </li>
            ))}
          </ul>
        ))}
      </div>
    </div>
  );
}
