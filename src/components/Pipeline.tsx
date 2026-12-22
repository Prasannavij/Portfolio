import { cn } from "@/lib/utils";

/** The stages of a system, in order: a row on wide screens, a column on phones. */
const Pipeline = ({ steps, compact }: { steps: { title: string; text: string }[]; compact?: boolean }) => (
  <ol className={cn("flex", compact ? "flex-wrap gap-x-2 gap-y-3" : "flex-col gap-3 lg:flex-row")}>
    {steps.map((step, i) => (
      <li key={step.title} className={cn("flex items-center gap-2", !compact && "flex-1 flex-col lg:flex-row")}>
        <div className={cn("rounded-[4px] border border-primary/40 bg-primary/5", compact ? "px-3 py-1.5" : "w-full self-stretch p-4")}>
          <p className={cn("font-medium text-primary", compact ? "text-xs" : "text-sm font-medium")}>{step.title}</p>
          {!compact && <p className="mt-1 text-sm text-muted-foreground">{step.text}</p>}
        </div>
        {i < steps.length - 1 && (
          <span aria-hidden="true" className={cn("text-muted-foreground", !compact && "rotate-90 lg:rotate-0")}>
            →
          </span>
        )}
      </li>
    ))}
  </ol>
);

export default Pipeline;
