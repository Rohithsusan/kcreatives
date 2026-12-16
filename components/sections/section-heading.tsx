import { cn } from "@/lib/utils";

export function SectionHeading({
  eyebrow,
  title,
  text,
  className,
  align = "left",
}: {
  eyebrow: string;
  title: React.ReactNode;
  text?: string;
  className?: string;
  align?: "left" | "center";
}) {
  return (
    <div className={cn("max-w-3xl", align === "center" && "mx-auto text-center", className)}>
      <p className="mb-4 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.22em] text-brand">
        <span className="h-px w-6 bg-brand" />
        {eyebrow}
      </p>
      <h2 className="font-display text-4xl leading-[1.02] font-medium tracking-[-0.035em] text-ink sm:text-5xl md:text-6xl">
        {title}
      </h2>
      {text && <p className="mt-5 max-w-2xl text-base leading-relaxed text-neutral-600 sm:text-lg">{text}</p>}
    </div>
  );
}
