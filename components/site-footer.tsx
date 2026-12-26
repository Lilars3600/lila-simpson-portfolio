import { links } from '@/lib/site-data'
import { InkLink } from '@/components/ink-link'

export function SiteFooter() {
  return (
    <footer
      id="contact"
      className="mt-8 border-t-[2.5px] border-foreground bg-secondary"
    >
      <div className="mx-auto flex w-full max-w-5xl flex-col gap-8 px-5 py-14 md:flex-row md:items-center md:justify-between">
        <div className="flex flex-col gap-2">
          <h2 className="font-display text-4xl text-balance text-foreground md:text-5xl">
            {"Let's connect."}
          </h2>
          <p className="leading-relaxed text-secondary-foreground">
            Recruiters, friends, and family are all welcome.
          </p>
        </div>
        <div className="flex flex-wrap gap-3">
          <InkLink href={links.linkedin} variant="primary" external>
            LinkedIn
          </InkLink>
          <InkLink href={links.github} external>
            GitHub
          </InkLink>
        </div>
      </div>
      <p className="mx-auto w-full max-w-5xl px-5 pb-8 text-sm text-secondary-foreground">
        &copy; {new Date().getFullYear()} Lila Simpson
      </p>
    </footer>
  )
}
