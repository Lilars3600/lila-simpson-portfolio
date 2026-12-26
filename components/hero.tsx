import Image from 'next/image'
import { links } from '@/lib/site-data'
import { InkLink } from '@/components/ink-link'

export function Hero() {
  return (
    <section
      id="top"
      className="mx-auto flex w-full max-w-5xl flex-col-reverse items-center gap-8 px-5 pt-6 pb-16 md:flex-row md:gap-12 md:pt-12 md:pb-24"
    >
      <div className="flex flex-1 flex-col gap-6">
        <p className="w-fit rounded-full border-2 border-foreground bg-secondary px-4 py-1 text-sm font-semibold">
          Websites &amp; apps
        </p>
        <h1 className="font-display text-6xl leading-none text-balance text-foreground md:text-8xl">
          {"Hi, I'm "}
          <span className="text-primary">Lila Simpson.</span>
        </h1>
        <p className="max-w-lg text-lg leading-relaxed text-pretty text-muted-foreground">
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
      </div>
      <div className="ink-box w-60 shrink-0 overflow-hidden rounded-full bg-card md:w-80">
        <Image
          src="/images/hero-computer.png"
          alt="Vintage cartoon computer waving hello"
          width={640}
          height={640}
          priority
          className="wobble h-auto w-full scale-110"
        />
      </div>
    </section>
  )
}
