import { links } from '@/lib/site-data'
import { InkLink } from '@/components/ink-link'
import { SectionHeading } from '@/components/section-heading'

export function Resume() {
  return (
    <section
      id="resume"
      aria-labelledby="resume-heading"
      className="mx-auto flex w-full max-w-5xl flex-col gap-6 px-5 py-16 md:flex-row md:items-end md:justify-between"
    >
      <div className="flex flex-col gap-4">
        <SectionHeading id="resume-heading" eyebrow="Resume">
          The paper version
        </SectionHeading>
        <p className="max-w-md leading-relaxed text-muted-foreground">
          {links.resume
            ? 'Download my resume, or find my full work history on LinkedIn.'
            : 'My resume is on its way here. For now, you can find my work history on LinkedIn.'}
        </p>
      </div>
      <div className="flex flex-wrap gap-3">
        {links.resume && (
          <InkLink href={links.resume} variant="primary" download>
            Download resume (PDF)
          </InkLink>
        )}
        <InkLink
          href={links.linkedin}
          variant={links.resume ? 'plain' : 'primary'}
          external
        >
          View on LinkedIn
        </InkLink>
      </div>
    </section>
  )
}
