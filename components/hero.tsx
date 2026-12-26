import { links } from '@/lib/site-data'
import { InkLink } from '@/components/ink-link'

export function Hero() {
  return (
    <section
      id="top"
      className="mx-auto flex w-full max-w-5xl flex-col gap-6 px-5 pt-6 pb-16 md:pt-12 md:pb-24"
    >
      <p className="w-fit rounded-full border-2 border-foreground bg-secondary px-4 py-1 text-sm font-semibold">
        Websites &amp; apps
      </p>
      <h1 className="font-display text-6xl leading-none text-balance text-foreground md:text-8xl">
        {"Hi, I'm "}
        <span className="text-primary">Lila Simpson.</span>
      </h1>
      <p className="max-w-xl text-lg leading-relaxed text-pretty text-muted-foreground">
        Every site and app here is a personal project that means a lot to me.
        Together they tell a little story of who I am, and show what I can
        build for the web.
      </p>
      <div className="flex flex-wrap gap-3">
        <InkLink href="#work" variant="primary">
          See my work
        </InkLink>
        <InkLink href={links.github} external>
          GitHub
        </InkLink>
        <InkLink href={links.linkedin} external>
          LinkedIn
        </InkLink>
      </div>
    </section>
  )
}
