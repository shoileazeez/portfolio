import Link from 'next/link'
import { ArrowUpRight } from 'lucide-react'
import { SectionHeading } from './SectionHeading'
import { formatDate } from '@/lib/format'
import type { Post } from '@/lib/queries'

export function WritingSection({ posts }: { posts: Post[] }) {
  if (posts.length === 0) return null

  return (
    <section id="writing" className="scroll-mt-16 border-b border-border py-20 sm:py-24" aria-labelledby="writing-title">
      <div className="shell">
        <SectionHeading
          label="Writing"
          title="Field notes from building and breaking things."
          description="What I learn while shipping automation, backend systems and ML services — written for the next engineer who has to maintain it."
        />

        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {posts.slice(0, 3).map((post) => (
            <article key={post.id} className="group panel flex flex-col p-7 transition-colors hover:border-foreground/25">
              <p className="flex flex-wrap items-center gap-x-2 font-mono text-xs text-muted-foreground">
                <time dateTime={post.date}>{formatDate(post.date)}</time>
                {post.read_time ? (
                  <>
                    <span aria-hidden="true">·</span>
                    <span>{post.read_time}</span>
                  </>
                ) : null}
              </p>

              <h3 className="mt-4 text-xl font-semibold leading-snug tracking-[-0.02em]">
                <Link href={`/writing/${post.slug}`} className="transition-colors group-hover:text-primary">
                  {post.title}
                </Link>
              </h3>

              <p className="mt-3 line-clamp-3 text-[15px] leading-relaxed text-muted-foreground">
                {post.excerpt || post.description}
              </p>

              <div className="mt-6 flex flex-wrap gap-1.5">
                {(post.tags ?? []).slice(0, 3).map((tag) => (
                  <span key={tag} className="rounded-full bg-secondary px-2.5 py-1 font-mono text-xs text-secondary-foreground">
                    {tag}
                  </span>
                ))}
              </div>

              <Link
                href={`/writing/${post.slug}`}
                className="mt-7 inline-flex items-center gap-2 text-sm font-semibold"
              >
                Read the note
                <ArrowUpRight className="h-4 w-4 text-primary transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </Link>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
