import Image from 'next/image'
import { ArrowUpRight } from 'lucide-react'
import { projects } from '@/lib/site-data'
import { SectionHeading } from '@/components/section-heading'

export function Projects() {
  return (
    <section
      id="work"
      aria-labelledby="work-heading"
      className="mx-auto flex w-full max-w-5xl flex-col gap-10 px-5 py-16"
    >
      <SectionHeading id="work-heading" eyebrow="The work">
        Things I&apos;ve made
      </SectionHeading>

      <ul className="grid gap-8 md:grid-cols-3">
        {projects.map((project) => (
          <li key={project.url}>
            <a
              href={project.url}
              target="_blank"
              rel="noopener noreferrer"
              className="ink-box ink-lift group flex h-full flex-col overflow-hidden rounded-2xl bg-card focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-ring/50"
            >
              <div className="relative border-b-[2.5px] border-foreground bg-background">
                <Image
                  src={project.image}
                  alt={project.imageAlt}
                  width={1280}
                  height={960}
                  sizes="(min-width: 768px) 320px, 100vw"
                  className="aspect-[4/3] h-auto w-full object-cover object-top"
                />
                <span className="absolute top-3 left-3 rounded-full border-2 border-foreground bg-card px-3 py-0.5 text-xs font-semibold">
                  {project.kind}
                </span>
              </div>
              <div className="flex flex-1 flex-col gap-3 p-5">
                <h3 className="flex items-start justify-between gap-2 font-display text-xl leading-tight text-foreground lg:text-2xl">
                  <span className="min-w-0 [overflow-wrap:anywhere]">
                    {project.name}
                  </span>
                  <ArrowUpRight
                    className="size-5 shrink-0 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    aria-hidden="true"
                  />
                </h3>
                <p className="text-sm leading-relaxed text-muted-foreground">
                  {project.description}
                </p>
                <div className="mt-auto flex flex-col gap-1 pt-2 text-xs">
                  <span className="font-semibold text-primary">
                    Built with {project.builtWith}
                  </span>
                  <span className="text-muted-foreground">
                    {project.displayUrl}
                    <span className="sr-only"> (opens in a new tab)</span>
                  </span>
                </div>
              </div>
            </a>
          </li>
        ))}
      </ul>

      <div className="flex flex-col gap-1 rounded-2xl border-[2.5px] border-dashed border-foreground p-5 md:flex-row md:items-center md:gap-4">
        <span className="w-fit shrink-0 rounded-full bg-secondary px-3 py-0.5 text-xs font-semibold whitespace-nowrap">
          In the works
        </span>
        <div className="flex flex-col gap-2">
          <p className="text-sm leading-relaxed text-muted-foreground">
            <span className="font-semibold text-foreground">Money Star</span>
            {
              ': a multi-income tracker app designed for contract workers and people with multiple streams of income to easily track their earnings. Coming soon.'
            }
          </p>
          <span className="text-xs font-semibold text-primary">
            Built with VS Code + GitHub Copilot
          </span>
        </div>
      </div>
    </section>
  )
}
