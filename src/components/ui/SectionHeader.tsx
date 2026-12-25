interface SectionHeaderProps {
  index?: string;
  label: string;
  title: string;
  aside?: string;
  as?: "h1" | "h2";
}

/**
 * Editorial section header combining optional monospace index, Bebas Neue display title,
 * and optional Lora italic aside.
 */
export function SectionHeader({
  index,
  label,
  title,
  aside,
  as = "h2",
}: SectionHeaderProps) {
  const Heading = as;

  return (
    <div className="mb-10 flex flex-col justify-between gap-4 border-b border-hairline pb-6 md:flex-row md:items-end">
      <div>
        <p className="font-mono text-xs tracking-widest text-signal uppercase">
          {index ? `[${index} // ${label}]` : `[${label}]`}
        </p>
        <Heading className="mt-2 font-display text-4xl leading-none tracking-wide text-ink-primary sm:text-5xl">
          {title}
        </Heading>
      </div>
      {aside ? (
        <p className="max-w-md font-serif text-base italic text-ink-secondary">
          {aside}
        </p>
      ) : null}
    </div>
  );
}
