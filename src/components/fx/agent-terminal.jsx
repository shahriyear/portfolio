import { useEffect, useState } from "react";
import { useReducedMotion } from "@/hooks/use-motion";
import { cn } from "@/lib/utils";

// An illustration of how a change ships: spec → agent → tests → human review.
const LINES = [
  { kind: "cmd", text: "claude" },
  { kind: "in", text: "Implement specs/callback-verification.md" },
  { kind: "ok", text: "Read spec: requirements, edge cases, acceptance criteria" },
  { kind: "ok", text: "Loaded CLAUDE.md, ADRs and working rules" },
  { kind: "ok", text: "Implemented the change against the spec" },
  { kind: "ok", text: "Tests passing: unit, integration, contract" },
  { kind: "wait", text: "Waiting for review by Fahim before merge" },
];

const TYPED = new Set(["cmd", "in"]);

const MARKS = {
  cmd: { symbol: "$", className: "text-muted-foreground" },
  in: { symbol: ">", className: "text-brand" },
  ok: { symbol: "✓", className: "text-emerald-600 dark:text-emerald-400" },
  wait: { symbol: "●", className: "text-amber-500 dark:text-amber-400 animate-pulse" },
};

/**
 * Plays the session line by line: typed lines are typed out, the rest appear
 * after a short "thinking" pause. Loops. All lines are always rendered so the
 * card never changes height.
 */
export function AgentTerminal() {
  const reduced = useReducedMotion();
  const [line, setLine] = useState(0);
  const [chars, setChars] = useState(0);

  useEffect(() => {
    if (reduced) return;
    let delay;
    let next;

    if (line >= LINES.length) {
      delay = 4500;
      next = () => {
        setLine(0);
        setChars(0);
      };
    } else if (TYPED.has(LINES[line].kind) && chars < LINES[line].text.length) {
      delay = 28 + Math.random() * 40;
      next = () => setChars((c) => c + 1);
    } else {
      delay = TYPED.has(LINES[line].kind) ? 350 : 520;
      next = () => {
        setLine((l) => l + 1);
        setChars(0);
      };
    }

    const id = setTimeout(next, delay);
    return () => clearTimeout(id);
  }, [line, chars, reduced]);

  const current = reduced ? LINES.length : line;
  // The cursor sits on the line being typed, otherwise at the end of the last line shown.
  const cursorIndex =
    current < LINES.length && TYPED.has(LINES[current].kind) ? current : current - 1;

  return (
    <div className="relative">
      <div className="absolute -inset-4 -z-10 rounded-3xl sm:-inset-6 bg-gradient-to-br from-brand/25 via-transparent to-brand-2/20 blur-2xl" />
      <div className="gradient-ring shadow-2xl shadow-brand/10">
        <div className="gradient-ring-inner overflow-hidden font-mono text-xs sm:text-[13px]">
          <div className="flex items-center gap-2 border-b px-4 py-3">
            <span className="size-2.5 rounded-full bg-red-400/70" />
            <span className="size-2.5 rounded-full bg-amber-400/70" />
            <span className="size-2.5 rounded-full bg-emerald-400/70" />
            <span className="ml-2 truncate text-xs text-muted-foreground">
              ~/portpos — how a change ships
            </span>
          </div>
          <div className="space-y-2 p-4 leading-relaxed sm:p-5">
            {LINES.map((item, i) => {
              const done = i < current;
              const active = i === current;
              const typed = TYPED.has(item.kind);
              const visible = done || (active && typed);
              const text = active && typed ? item.text.slice(0, chars) : item.text;
              const mark = MARKS[item.kind];

              return (
                <p
                  key={i}
                  className={cn(
                    "flex gap-2 transition-all duration-300",
                    visible ? "translate-x-0 opacity-100" : "-translate-x-1 opacity-0",
                  )}
                >
                  <span className={mark.className}>{mark.symbol}</span>
                  <span className={item.kind === "ok" ? "text-muted-foreground" : ""}>
                    {text}
                    {i === cursorIndex && (
                      <span className="ml-0.5 inline-block h-4 w-2 translate-y-0.5 animate-pulse bg-brand/80" />
                    )}
                  </span>
                </p>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
