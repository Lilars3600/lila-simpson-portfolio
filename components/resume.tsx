import { links } from '@/lib/site-data'
import { resume, type Job } from '@/lib/resume-data'
import { InkLink } from '@/components/ink-link'
import { SectionHeading } from '@/components/section-heading'

function SubHeading({ children }: { children: React.ReactNode }) {
  return (
    <h3 className="w-fit rounded-full border-2 border-foreground bg-secondary px-4 py-1 text-sm font-semibold tracking-widest uppercase">
      {children}
    </h3>
  )
}

function Bullets({ items }: { items: string[] }) {
  return (
    <ul className="flex list-disc flex-col gap-1.5 pl-5 text-sm leading-relaxed text-muted-foreground marker:text-primary">
      {items.map((item) => (
        <li key={item}>{item}</li>
      ))}
    </ul>
  )
}

function JobEntry({ job }: { job: Job }) {
  return (
    <li className="flex flex-col gap-3 border-l-[2.5px] border-foreground pl-5">
      <div className="flex flex-col gap-0.5 md:flex-row md:items-baseline md:justify-between md:gap-4">
        <div className="flex flex-col">
          {job.title && (
            <span className="font-display text-xl text-foreground">
              {job.title}
            </span>
          )}
          <span
            className={
              job.title
                ? 'font-semibold text-primary'
                : 'font-display text-xl text-foreground'
            }
          >
            {job.org}
          </span>
          <span className="text-sm text-muted-foreground">{job.meta}</span>
        </div>
        <span className="shrink-0 text-sm font-semibold text-foreground">
          {job.dates}
        </span>
      </div>

      {job.details && <Bullets items={job.details} />}

      {job.roles && (
        <ul className="flex flex-col gap-4">
          {job.roles.map((role) => (
            <li key={role.title} className="flex flex-col gap-2">
              <div className="flex flex-col md:flex-row md:items-baseline md:justify-between md:gap-4">
                <span className="font-semibold text-primary">{role.title}</span>
                <span className="shrink-0 text-sm text-muted-foreground">
                  {role.dates}
                </span>
              </div>
              <Bullets items={role.details} />
            </li>
          ))}
        </ul>
      )}
    </li>
  )
}

export function Resume() {
  return (
    <section
      id="resume"
      aria-labelledby="resume-heading"
      className="mx-auto flex w-full max-w-5xl flex-col gap-8 px-5 py-16"
    >
      <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
        <SectionHeading id="resume-heading" eyebrow="Resume">
          The paper version
        </SectionHeading>
        <div className="flex flex-wrap gap-3">
          {links.resume && (
            <InkLink href={links.resume} variant="primary" download>
              Download plain copy (PDF)
            </InkLink>
          )}
          <InkLink href={links.linkedin} external>
            View on LinkedIn
          </InkLink>
        </div>
      </div>

      <article
        aria-label="Full resume"
        className="ink-box flex flex-col gap-10 rounded-2xl bg-card p-6 md:p-10"
      >
        <header className="flex flex-col gap-3 border-b-[2.5px] border-dashed border-foreground pb-8">
          <p className="font-display text-4xl text-foreground md:text-5xl">
            {resume.name}
          </p>
          <p className="flex flex-wrap gap-x-3 gap-y-1 text-sm text-muted-foreground">
            <span>{resume.pronouns}</span>
            <span aria-hidden="true">·</span>
            <span>{resume.location}</span>
            <span aria-hidden="true">·</span>
            <a
              href={`mailto:${resume.email}`}
              className="font-medium text-primary underline decoration-2 underline-offset-4"
            >
              {resume.email}
            </a>
          </p>
          <p className="max-w-3xl leading-relaxed text-pretty text-foreground">
            {resume.summary}
          </p>
        </header>

        <div className="flex flex-col gap-6">
          <SubHeading>Relevant experience</SubHeading>
          <ul className="flex flex-col gap-8">
            {resume.experience.map((job) => (
              <JobEntry key={job.org} job={job} />
            ))}
          </ul>
        </div>

        <div className="flex flex-col gap-6">
          <SubHeading>Education</SubHeading>
          <ul className="grid gap-6 md:grid-cols-2">
            {resume.education.map((edu) => (
              <li
                key={edu.school}
                className="flex flex-col gap-3 rounded-xl border-2 border-foreground bg-background p-5"
              >
                <div className="flex flex-col gap-0.5">
                  <span className="font-display text-xl text-foreground">
                    {edu.school}
                  </span>
                  <span className="font-semibold text-primary">
                    {edu.title}
                  </span>
                  <span className="text-sm text-muted-foreground">
                    {[edu.meta, edu.dates].filter(Boolean).join(' · ')}
                  </span>
                </div>
                <Bullets items={edu.details} />
              </li>
            ))}
          </ul>
        </div>

        <div className="flex flex-col gap-6">
          <SubHeading>Skills</SubHeading>
          <div className="flex flex-col gap-6">
            {resume.skills.map((group) => (
              <div key={group.group} className="flex flex-col gap-3">
                <h4 className="font-semibold text-foreground">
                  {group.group}
                </h4>
                <ul className="flex flex-wrap gap-2">
                  {group.items.map((item) => (
                    <li
                      key={item}
                      className="rounded-full border-2 border-foreground bg-background px-3 py-1 text-sm"
                    >
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </article>
    </section>
  )
}
