const tools = [
  'Shopify + Sidekick',
  'Google AI Studio',
  'VS Code + GitHub Copilot',
  'v0 by Vercel',
  'Lovable',
]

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
            My Process
          </p>
          <h2
            id="how-heading"
            className="font-display text-3xl text-balance md:text-4xl"
          >
            Human-led, AI-assisted: Original ideas &amp; creative, iterative prompting
          </h2>
        </div>
        <div className="flex flex-1 flex-col gap-5">
          <p className="text-lg leading-relaxed text-pretty">
            I bring original ideas to the table and make all of the decisions regarding design, features and functionality. I lean into fun, interactive and user-friendly UX. Using AI development tools to help, I turn my ideas into real, working websites and apps. For some of my sites, like my online shop, I also manually write and edit pieces of the code so I am familiar with JSON, HTML and CSS. If you have an idea that you want turned into an app or website, no matter what stage your idea is at, contact me and I&apos;ll make it happen!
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
