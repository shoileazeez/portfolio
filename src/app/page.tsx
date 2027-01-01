import { SiteHeader } from '@/components/site/SiteHeader'
import { SiteFooter } from '@/components/site/SiteFooter'
import { Hero } from '@/components/site/Hero'
import { Marquee } from '@/components/site/Marquee'
import { Services } from '@/components/site/Services'
import { WorkSection } from '@/components/site/WorkSection'
import { ProjectsSection } from '@/components/site/ProjectsSection'
import { WritingSection } from '@/components/site/WritingSection'
import { AboutSection } from '@/components/site/AboutSection'
import { ProcessSection } from '@/components/site/ProcessSection'
import { OpenToRoles } from '@/components/site/OpenToRoles'
import { ContactSection } from '@/components/site/ContactSection'
import {
  getAgentRuns,
  getCaseStudies,
  getExperience,
  getPersonalInfo,
  getPosts,
  getProjects,
  getSkills,
} from '@/lib/queries'

export const dynamic = 'force-dynamic'

const TOOLBELT = [
  'Growth & marketing agents',
  'Sales follow-up systems',
  'Repetitive-task automation',
  'Platform blocker watch',
  'Next.js',
  'TypeScript',
  'PostgreSQL',
  'FastAPI',
  'Python',
  'Django',
  'Redis',
  'Docker',
  'Jira · GitHub · Slack',
]

export default async function HomePage() {
  const [info, runs, caseStudies, projects, posts, experience, skills] = await Promise.all([
    getPersonalInfo(),
    getAgentRuns(4),
    getCaseStudies(),
    getProjects(),
    getPosts(),
    getExperience(),
    getSkills(),
  ])

  const stats = [
    { label: 'Case studies', value: String(caseStudies.length).padStart(2, '0') },
    { label: 'Builds shipped', value: String(projects.length).padStart(2, '0') },
    { label: 'Field notes', value: String(posts.length).padStart(2, '0') },
  ]

  return (
    <>
      <a
        href="#work"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-[60] focus:rounded-full focus:bg-primary focus:px-4 focus:py-2 focus:text-sm focus:text-primary-foreground"
      >
        Skip to work
      </a>
      <SiteHeader avatar={info?.avatar} name={info?.name ?? 'Shoile Abdulazeez'} />
      <main id="main">
        <Hero info={info} runs={runs} stats={stats} />
        <Marquee items={TOOLBELT} />
        <Services />
        <WorkSection caseStudies={caseStudies} />
        <ProjectsSection projects={projects} />
        <WritingSection posts={posts} />
        <AboutSection info={info} experience={experience} skills={skills} />
        <ProcessSection />
        <OpenToRoles info={info} />
        <ContactSection info={info} />
      </main>
      <SiteFooter info={info} />
    </>
  )
}
