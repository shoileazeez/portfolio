import Link from 'next/link'
import { Github, Linkedin, Mail } from 'lucide-react'
import type { PersonalInfo } from '@/lib/queries'

export function SiteFooter({ info }: { info: PersonalInfo | null }) {
  const name = info?.name ?? 'Shoile Abdulazeez'
  const email = info?.email ?? 'shoileabdulazeez@gmail.com'
  const year = new Date().getFullYear()

  return (
    <footer className="border-t border-border">
      <div className="shell grid gap-10 py-14 md:grid-cols-[1.4fr_1fr_1fr]">
        <div className="max-w-sm">
          <div className="flex items-center gap-2.5">
            <span className="grid h-8 w-8 place-items-center rounded-lg bg-primary font-mono text-xs font-semibold text-primary-foreground">
              SA
            </span>
            <span className="text-sm font-semibold">{name}</span>
          </div>
          <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
            Freelance full-stack engineer building AI agents, workflow automation and the backends that keep them running.
          </p>
        </div>

        <div>
          <p className="eyebrow">Explore</p>
          <ul className="mt-4 space-y-2.5 text-sm">
            <li>
              <Link href="/#work" className="text-muted-foreground transition-colors hover:text-foreground">
                Case studies
              </Link>
            </li>
            <li>
              <Link href="/#projects" className="text-muted-foreground transition-colors hover:text-foreground">
                Projects
              </Link>
            </li>
            <li>
              <Link href="/#writing" className="text-muted-foreground transition-colors hover:text-foreground">
                Writing
              </Link>
            </li>
            <li>
              <Link href="/#about" className="text-muted-foreground transition-colors hover:text-foreground">
                About
              </Link>
            </li>
          </ul>
        </div>

        <div>
          <p className="eyebrow">Elsewhere</p>
          <ul className="mt-4 space-y-2.5 text-sm">
            {info?.github ? (
              <li>
                <a
                  href={info.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-muted-foreground transition-colors hover:text-foreground"
                >
                  <Github className="h-4 w-4" /> GitHub
                </a>
              </li>
            ) : null}
            {info?.linkedin ? (
              <li>
                <a
                  href={info.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-muted-foreground transition-colors hover:text-foreground"
                >
                  <Linkedin className="h-4 w-4" /> LinkedIn
                </a>
              </li>
            ) : null}
            <li>
              <a
                href={`mailto:${email}`}
                className="inline-flex items-center gap-2 text-muted-foreground transition-colors hover:text-foreground"
              >
                <Mail className="h-4 w-4" /> {email}
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-border">
        <div className="shell flex flex-col gap-2 py-6 text-xs text-muted-foreground sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {year} {name}. All rights reserved.
          </p>
          <p className="font-mono">Next.js · PostgreSQL · deployed on Vercel</p>
        </div>
      </div>
    </footer>
  )
}
