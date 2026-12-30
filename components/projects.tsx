'use client'

import Image from 'next/image'
import { ArrowUpRight, Play, X } from 'lucide-react'
import { useState, useEffect } from 'react'
import { createPortal } from 'react-dom'
import { projects } from '@/lib/site-data'
import { SectionHeading } from '@/components/section-heading'

export function Projects() {
  const [activeVideo, setActiveVideo] = useState<{ title: string; id: string } | null>(null)
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
  }, [])

  const nourishVideos = [
    { title: 'Add Goal Demo', id: '0kEI8KWRGdA' },
    { title: 'Log Progress Demo', id: 'i2gVzPd3vaY' },
    { title: 'View Stats Demo', id: 'EcXPjQK_PFk' },
  ]

  const wrapItUpVideos = [
    { title: 'Unwrap Demo', id: 'ztel1Awju1U' },
    { title: 'Wrap Gift Demo', id: 'RZfw8QbVGL8' },
  ]

  return (
    <section
      id="work"
      aria-labelledby="work-heading"
      className="mx-auto flex w-full max-w-5xl flex-col gap-10 px-5 py-16"
    >
      <SectionHeading id="work-heading" eyebrow="My Projects">
        Things I&apos;ve made
      </SectionHeading>

      <ul className="flex flex-col gap-8">
        {projects.map((project) => {
          const isSpider = project.name.includes('Spiders')
          const isNourish = project.name.includes('Nourish Your Soul')
          const isWrapItUp = project.name.includes('Wrap It Up')
          const projectVideos = isNourish
            ? nourishVideos
            : isWrapItUp
              ? wrapItUpVideos
              : null
          return (
            <li key={project.url}>
              <div className="ink-box group flex flex-col overflow-hidden rounded-2xl bg-card p-6 md:p-8 gap-4">
                {/* Top badge row */}
                <div className="flex items-center justify-between">
                  <span className="rounded-full border-2 border-foreground bg-background px-3 py-0.5 text-xs font-semibold">
                    {project.kind}
                  </span>
                  <a
                    href={project.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="md:hidden"
                  >
                    <ArrowUpRight
                      className="size-5 shrink-0 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 text-foreground"
                      aria-hidden="true"
                    />
                  </a>
                </div>

                {/* Main row: Logo/Title/Description on left, Screenshot aligned to top of logo on right */}
                <div className="flex flex-col md:flex-row gap-6 md:gap-8 items-start">
                  <div className="flex flex-col flex-1 gap-4 w-full self-stretch">
                    <div className="flex flex-col gap-2">
                      <div className="flex items-center">
                        <div className={`relative flex items-center ${isSpider ? 'w-40 py-1' : 'size-12'}`}>
                          <Image
                            src={project.logo}
                            alt=""
                            width={isSpider ? 200 : 48}
                            height={isSpider ? 60 : 48}
                            className={isSpider ? 'w-full h-auto object-contain' : 'size-12 object-contain'}
                          />
                        </div>
                      </div>
                      <a
                        href={project.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="group/link inline-flex items-center gap-2"
                      >
                        <h3 className="font-display text-2xl md:text-3xl leading-tight text-foreground min-w-0 [overflow-wrap:anywhere] underline-offset-4 group-hover/link:underline">
                          {project.name}
                        </h3>
                        <ArrowUpRight
                          className="hidden md:block size-6 shrink-0 transition-transform group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5 text-foreground"
                          aria-hidden="true"
                        />
                      </a>
                    </div>

                    <p className="text-sm md:text-base leading-relaxed text-muted-foreground">
                      {project.description}
                    </p>

                    {!projectVideos && (
                      <div className="mt-auto flex flex-col gap-1 pt-3 text-xs border-t border-foreground/15">
                        <span className="font-semibold text-primary">
                          Built with {project.builtWith}
                        </span>
                        <a
                          href={project.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-muted-foreground hover:underline"
                        >
                          {project.displayUrl}
                          <span className="sr-only"> (opens in a new tab)</span>
                        </a>
                      </div>
                    )}
                  </div>

                  {/* Right side: Screenshot aligned with top of logo */}
                  <div className="w-full md:w-[380px] shrink-0">
                    <a
                      href={project.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="relative block overflow-hidden rounded-xl border-2 border-foreground bg-background"
                    >
                      <Image
                        src={project.image}
                        alt={project.imageAlt}
                        width={1280}
                        height={960}
                        sizes="(min-width: 768px) 380px, 100vw"
                        className="aspect-[4/3] h-auto w-full object-cover object-top"
                      />
                    </a>
                  </div>
                </div>

                {/* Demo videos row (uniform size halfway between old 3-col and 2-col widths) */}
                {projectVideos && (
                  <>
                    <div className="flex flex-wrap gap-4 my-2">
                      {projectVideos.map((video, idx) => (
                        <div key={idx} className="flex flex-col gap-1.5 w-full sm:w-[202px]">
                          <span className="text-xs font-semibold text-foreground">{video.title}</span>
                          <button
                            type="button"
                            onClick={(e) => {
                              e.stopPropagation()
                              console.log('OPEN VIDEO:', video.id)
                              setActiveVideo(video)
                            }}
                            className="relative w-full overflow-hidden rounded-xl border-2 border-foreground bg-background cursor-pointer group/vid aspect-video flex items-center justify-center text-left focus:outline-none focus:ring-2 focus:ring-ring"
                          >
                            <img
                              src={`https://img.youtube.com/vi/${video.id}/hqdefault.jpg`}
                              alt={video.title}
                              className="pointer-events-none absolute inset-0 w-full h-full object-cover opacity-90 transition-transform duration-300 group-hover/vid:scale-105"
                            />
                            <div className="pointer-events-none absolute inset-0 bg-black/30 flex items-center justify-center transition-colors group-hover/vid:bg-black/50">
                              <div className="size-10 rounded-full bg-primary text-primary-foreground flex items-center justify-center ink-box transition-transform group-hover/vid:scale-110 shadow-md">
                                <Play className="size-5 fill-primary-foreground ml-0.5" />
                              </div>
                            </div>
                          </button>
                        </div>
                      ))}
                    </div>

                    <div className="flex flex-col gap-1 pt-3 text-xs border-t border-foreground/15">
                      <span className="font-semibold text-primary">
                        Built with {project.builtWith}
                      </span>
                      <a
                        href={project.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-muted-foreground hover:underline"
                      >
                        {project.displayUrl}
                        <span className="sr-only"> (opens in a new tab)</span>
                      </a>
                    </div>
                  </>
                )}
              </div>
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

      {/* Mini-player Modal rendered via createPortal */}
      {mounted && activeVideo && createPortal(
        <div
          className="fixed inset-0 z-[9999] bg-black/70 flex items-center justify-center p-4 animate-in fade-in duration-200"
          onClick={() => setActiveVideo(null)}
        >
          <div
            className="relative w-full max-w-4xl rounded-2xl border-2 border-foreground bg-card p-5 shadow-2xl ink-box"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between mb-3">
              <h4 className="font-display text-xl text-foreground">{activeVideo.title}</h4>
              <button
                type="button"
                onClick={() => setActiveVideo(null)}
                className="size-8 rounded-full border-2 border-foreground bg-background flex items-center justify-center hover:bg-muted transition-colors"
                aria-label="Close video"
              >
                <X className="size-4" />
              </button>
            </div>
            <div style={{ position: 'relative', paddingBottom: '56.25%', height: 0, overflow: 'hidden', borderRadius: '12px' }} className="border-2 border-foreground bg-black">
              <iframe
                src={`https://www.youtube-nocookie.com/embed/${activeVideo.id}?autoplay=1&rel=0&modestbranding=1`}
                title={activeVideo.title}
                style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', border: 0 }}
                allow="autoplay; encrypted-media; picture-in-picture"
                allowFullScreen
              />
            </div>
          </div>
        </div>,
        document.body
      )}
    </section>
  )
}
