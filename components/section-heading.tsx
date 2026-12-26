export function SectionHeading({
  id,
  eyebrow,
  children,
}: {
  id: string
  eyebrow: string
  children: React.ReactNode
}) {
  return (
    <div className="flex flex-col gap-2">
      <p className="text-sm font-semibold tracking-widest text-primary uppercase">
        {eyebrow}
      </p>
      <h2
        id={id}
        className="font-display text-4xl text-balance text-foreground md:text-5xl"
      >
        {children}
      </h2>
    </div>
  )
}
