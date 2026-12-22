import { useReducedMotion } from "framer-motion";
import { useEffect, useState } from "react";
import { profile } from "@/data/profile";
import { cn } from "@/lib/utils";

const role = JSON.stringify(
  { role: profile.role, company: profile.company, specialties: profile.specialties },
  null,
  2,
);

const session = [
  { command: "whoami", output: `${profile.name} • AI Engineer`, className: "pl-4 text-muted-foreground" },
  { command: "cat current_role.json", output: role, className: "text-primary" },
  { command: "cat location.txt", output: profile.location, className: "pl-4 text-muted-foreground" },
  {
    command: `python -c "print('Building scalable AI systems')"`,
    output: ">> Building scalable AI systems",
    className: "text-foreground",
  },
];

/** Ticks an output waits after its command has been typed. */
const PAUSE = 8;
const starts = session.map((_, i) =>
  session.slice(0, i).reduce((total, line) => total + line.command.length + PAUSE * 2, 0),
);
const last = session.length - 1;
const end = starts[last] + session[last].command.length + PAUSE;

/** Types the session out. All text is laid out from the start, so nothing on the page moves. */
const Terminal = () => {
  const reducedMotion = useReducedMotion();
  const [tick, setTick] = useState(0);
  const now = reducedMotion ? end : tick;

  useEffect(() => {
    if (reducedMotion) return;
    const timer = setInterval(() => {
      setTick((t) => {
        if (t >= end) clearInterval(timer);
        return Math.min(t + 1, end);
      });
    }, 28);
    return () => clearInterval(timer);
  }, [reducedMotion]);

  return (
    <div className="overflow-hidden rounded-md border border-border bg-card font-mono text-[13px] leading-relaxed">
      <div className="flex items-center gap-2 border-b border-border bg-muted px-4 py-3" aria-hidden="true">
        <span className="h-3 w-3 rounded-full bg-red-500" />
        <span className="h-3 w-3 rounded-full bg-amber-500" />
        <span className="h-3 w-3 rounded-full bg-emerald-500" />
        <span className="ml-auto text-xs text-muted-foreground">prasanna@ai-engineer:~$</span>
      </div>
      <div className="space-y-3 p-5">
        {session.map(({ command, output, className }, i) => {
          const typed = Math.max(0, now - starts[i]);
          const done = typed >= command.length + PAUSE;
          return (
            <div key={command} className="space-y-3">
              <p className={cn("flex gap-2 font-medium text-foreground", now < starts[i] && "opacity-0")}>
                <span aria-hidden="true" className="text-primary">$</span>
                <span>
                  {command.slice(0, typed)}
                  <span className="opacity-0">{command.slice(typed)}</span>
                </span>
              </p>
              <pre className={cn("whitespace-pre-wrap font-mono", className, !done && "opacity-0")}>
                {output}
                {i === last && (
                  <span aria-hidden="true" className="ml-1 inline-block h-4 w-2 translate-y-0.5 bg-primary motion-safe:animate-pulse" />
                )}
              </pre>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default Terminal;
