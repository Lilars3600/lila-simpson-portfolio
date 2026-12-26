import { links } from '@/lib/site-data'
import { InkLink } from '@/components/ink-link'
import { SectionHeading } from '@/components/section-heading'

const highlights = [
  { role: 'AI Quality and English Voice Expert', org: 'Micro1' },
  { role: 'Agentic AI Trainer', org: 'Handshake AI Fellowship' },
  { role: 'AI Data Auditor', org: 'SME Careers' },
  {
    role: 'B.S., Evolution, Ecology, and Biodiversity',
    org: 'UC Davis',
  },
]

export function Resume() {
  return (
    <section
      id="resume"
      aria-labelledby="resume-heading"
      className="mx-auto flex w-full max-w-5xl flex-col gap-8 px-5 py-16"
    >
      <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
        <div className="flex flex-col gap-4">
          <SectionHeading id="resume-heading" eyebrow="Resume">
            The paper version
          </SectionHeading>
          <p className="max-w-xl leading-relaxed text-pretty text-muted-foreground">
            AI training specialist focused on multimodal prompt development,
            model evaluation, and audio/video annotation, with a background in
            scientific research and machine-learning data labeling.
          </p>
        </div>
        <div className="flex flex-wrap gap-3">
          {links.resume && (
            <InkLink href={links.resume} variant="primary" download>
              Download resume (PDF)
            </InkLink>
          )}
          <InkLink href={links.linkedin} external>
            View on LinkedIn
          </InkLink>
        </div>
      </div>

      <ul className="grid gap-4 sm:grid-cols-2">
        {highlights.map((item) => (
          <li
            key={item.role}
            className="flex flex-col gap-1 rounded-2xl border-[2.5px] border-foreground bg-card p-5"
          >
            <span className="font-semibold text-foreground">{item.role}</span>
            <span className="text-sm text-primary">{item.org}</span>
          </li>
        ))}
      </ul>
    </section>
  )
}
