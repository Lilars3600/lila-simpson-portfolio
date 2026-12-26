const tools = ['Shopify + Sidekick', 'Google AI Studio', 'VS Code + GitHub Copilot']

export function HowIBuild() {
  return (
    <section
      id="how"
      aria-labelledby="how-heading"
      className="mx-auto w-full max-w-5xl px-5 py-16"
    >
      <div className="ink-box flex flex-col gap-6 rounded-2xl bg-primary p-8 text-primary-foreground md:flex-row md:items-start md:gap-12 md:p-12">
        <div className="flex flex-col gap-2 md:w-2/5">
          <p className="text-sm font-semibold tracking-widest text-secondary uppercase">
            How I build
          </p>
          <h2
            id="how-heading"
            className="font-display text-4xl text-balance md:text-5xl"
          >
            AI-assisted, idea-led.
          </h2>
        </div>
        <div className="flex flex-1 flex-col gap-5">
          <p className="text-lg leading-relaxed text-pretty">
            I bring the idea, the design, and the direction for every project,
            and I use AI development tools to help write the code. That lets me
            turn personal ideas into real, working websites and apps.
          </p>
          <ul className="flex flex-wrap gap-2" aria-label="Tools I use">
            {tools.map((tool) => (
              <li
                key={tool}
                className="rounded-full border-2 border-primary-foreground px-4 py-1 text-sm font-medium"
              >
                {tool}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}
