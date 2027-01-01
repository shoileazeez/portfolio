import Link from 'next/link'
import { ArrowUpRight, Linkedin } from 'lucide-react'
import { SectionHeading } from './SectionHeading'
import { formatDate } from '@/lib/format'
import type { Post } from '@/lib/queries'

function PostCard({ post, delay = 0 }: { post: Post; delay?: number }) {
  return (
    <article
      data-reveal
      style={{ '--reveal-delay': `${delay}ms` } as React.CSSProperties}
      className="group panel lift flex flex-col overflow-hidden hover:border-primary/40"
    >
      <Link href={`/writing/${post.slug}`} className="block overflow-hidden" tabIndex={-1} aria-hidden="true">
        {post.cover_image ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={post.cover_image}
            alt=""
            className="aspect-[16/10] w-full object-cover opacity-85 grayscale-[35%] transition-all duration-700 group-hover:scale-[1.03] group-hover:opacity-100 group-hover:grayscale-0"
          />
        ) : (
          <div className="dot-grid aspect-[16/10] w-full bg-card" />
        )}
      </Link>

      <div className="flex flex-1 flex-col p-6 sm:p-7">
        <p className="flex flex-wrap items-center gap-x-2 font-mono text-xs text-muted-foreground">
          <time dateTime={post.date}>{formatDate(post.date)}</time>
          {post.read_time ? (
            <>
              <span aria-hidden="true">·</span>
              <span>{post.read_time}</span>
            </>
          ) : null}
        </p>

        <h3 className="mt-3 text-xl font-semibold leading-snug tracking-[-0.025em]">
          <Link href={`/writing/${post.slug}`} className="transition-colors hover:text-primary">
            {post.title}
          </Link>
        </h3>

        <p className="mt-3 line-clamp-3 text-[15px] leading-relaxed text-muted-foreground">
          {post.excerpt || post.description}
        </p>

        <div className="mt-6 flex flex-wrap gap-1.5">
          {(post.tags ?? []).slice(0, 3).map((tag) => (
            <span key={tag} className="rounded-full border border-border px-2.5 py-1 font-mono text-xs text-muted-foreground">
              {tag}
            </span>
          ))}
        </div>

        <Link
          href={`/writing/${post.slug}`}
          className="mt-auto inline-flex items-center gap-2 pt-7 text-sm font-semibold text-foreground transition-colors hover:text-primary"
        >
          Read the note
          <ArrowUpRight className="h-4 w-4 text-primary transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
        </Link>
      </div>
    </article>
  )
}

function ExternalCard({ post, delay = 0 }: { post: Post; delay?: number }) {
  const href = post.external_url || '#'
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      data-reveal
      style={{ '--reveal-delay': `${delay}ms` } as React.CSSProperties}
      className="group panel lift flex h-full gap-5 p-6 hover:border-primary/50 sm:p-7"
    >
      <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-primary text-primary-foreground">
        <Linkedin className="h-5 w-5" aria-hidden="true" />
      </span>

      <span className="flex min-w-0 flex-1 flex-col">
        <span className="block text-lg font-semibold leading-snug tracking-[-0.02em] transition-colors group-hover:text-primary">
          {post.title}
        </span>
        <span className="mt-2 block text-sm leading-relaxed text-muted-foreground">
          {post.excerpt || post.description}
        </span>
        <span className="mt-auto flex flex-wrap items-center gap-x-2 pt-5 font-mono text-xs uppercase tracking-[0.16em] text-primary">
          Read on LinkedIn
          <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
        </span>
      </span>
    </a>
  )
}

export function WritingSection({ posts }: { posts: Post[] }) {
  if (posts.length === 0) return null

  const external = posts.filter((post) => Boolean(post.external_url))
  const internal = posts.filter((post) => !post.external_url)

  return (
    <section id="writing" className="scroll-mt-16 border-b border-border py-20 sm:py-28" aria-labelledby="writing-title">
      <div className="shell">
        <SectionHeading
          label="Writing"
          title="Field notes from building and breaking things."
          description="What I learn while shipping automation, backend systems and ML services — written for the next engineer who has to maintain it."
        />

        {internal.length > 0 ? (
          <div className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {internal.slice(0, 3).map((post, index) => (
              <PostCard key={post.id} post={post} delay={Math.min(index, 2) * 90} />
            ))}
          </div>
        ) : null}

        {external.length > 0 ? (
          <div className="mt-14">
            <div className="flex items-center gap-4">
              <span className="h-px flex-1 bg-border" aria-hidden="true" />
              <span className="eyebrow">Long reads on LinkedIn</span>
              <span className="h-px flex-1 bg-border" aria-hidden="true" />
            </div>

            <div className="mt-7 grid gap-5 md:grid-cols-2">
              {external.map((post, index) => (
                <ExternalCard key={post.id} post={post} delay={Math.min(index, 1) * 90} />
              ))}
            </div>
          </div>
        ) : null}
      </div>
    </section>
  )
}
