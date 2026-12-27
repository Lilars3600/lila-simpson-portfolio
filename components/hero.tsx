import Image from 'next/image'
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
      <h1 className="font-display text-[min(8.5vw,5.75rem)] leading-none whitespace-nowrap text-foreground">
        {"Hi, I'm "}
        <span className="text-primary">Lila Simpson.</span>
      </h1>
      <p className="max-w-2xl text-lg leading-relaxed text-pretty text-muted-foreground">
        I am an AI trainer, app and web developer, and artist. Here you will
        find examples of my work. Every site and app here was created with
        intention and tells a little piece of my story and the work I am
        capable of. Thank you for taking the time to look around.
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
      <div className="ink-box mt-2 size-21 overflow-hidden rounded-full bg-card sm:size-24">
        <Image
          src="/assets/aistudio/IMG_0716_B_W_1c7932fe.jpg"
          alt="Portrait of Lila Simpson"
          width={2885}
          height={2885}
          sizes="96px"
          priority
          className="h-full w-full object-contain"
        />
      </div>
    </section>
  )
}
