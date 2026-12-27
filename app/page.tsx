import { SiteHeader } from '@/components/site-header'
import { Hero } from '@/components/hero'
import { Projects } from '@/components/projects'
import { HowIBuild } from '@/components/how-i-build'
import { Resume } from '@/components/resume'
import { ResumeLogoSection } from '@/components/resume-logo-section'
import { SiteFooter } from '@/components/site-footer'

export default function Page() {
  return (
    <>
      <SiteHeader />
      <main>
        <Hero />
        <Projects />
        <HowIBuild />
        <Resume />
        <ResumeLogoSection />
      </main>
      <SiteFooter />
    </>
  )
}
