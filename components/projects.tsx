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
      <SectionHeading id="work-heading" eyebrow="My Projects">
        Things I&apos;ve made
      </SectionHeading>

      <ul className="grid gap-8 md:grid-cols-3">
        {projects.map((project) => {
          const isSpider = project.name.includes('Spiders')
          return (
            <li key={project.url}>
              <a
                href={project.url}
                target="_blank"
                rel="noopener noreferrer"
                className="ink-box ink-lift group flex h-full flex-col overflow-hidden rounded-2xl bg-card focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-ring/50 p-6"
              >
                {/* Header area with App/Website badge on top left */}
                <div className="flex items-center justify-between mb-3">
                  <span className="rounded-full border-2 border-foreground bg-background px-3 py-0.5 text-xs font-semibold">
                    {project.kind}
                  </span>
                  <ArrowUpRight
                    className="size-5 shrink-0 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 text-foreground"
                    aria-hidden="true"
                  />
                </div>

                {/* Logo area */}
                <div className={`mb-1 flex items-center justify-center ${isSpider ? 'w-full py-0 px-3' : 'size-16 mx-auto'}`}>
                  <Image
                    src={project.logo}
                    alt=""
                    width={isSpider ? 600 : 64}
                    height={isSpider ? 120 : 64}
                    className={isSpider ? 'w-full h-auto object-contain' : 'size-16 object-contain'}
                  />
                </div>

                {/* Title */}
                <h3 className="text-center font-display text-xl leading-tight text-foreground lg:text-2xl mb-3 min-w-0 [overflow-wrap:anywhere]">
                  {project.name}
                </h3>

                {/* Description with mt-auto for all cards so their upper/top positioning dynamically matches */}
                <p className="text-sm leading-relaxed text-muted-foreground mb-5 mt-auto">
                  {project.description}
                </p>

                {/* Screenshot positioned consistently */}
                <div className="relative mb-5 overflow-hidden rounded-xl border-2 border-foreground bg-background">
                  <Image
                    src={project.image}
                    alt={project.imageAlt}
                    width={1280}
                    height={960}
                    sizes="(min-width: 768px) 320px, 100vw"
                    className="aspect-[4/3] h-auto w-full object-cover object-top"
                  />
                </div>

                <div className="flex flex-col gap-1 pt-2 text-xs border-t border-foreground/15">
                  <span className="font-semibold text-primary">
                    Built with {project.builtWith}
                  </span>
                  <span className="text-muted-foreground">
                    {project.displayUrl}
                    <span className="sr-only"> (opens in a new tab)</span>
                  </span>
                </div>
              </a>
            </li>
          )
        })}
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
