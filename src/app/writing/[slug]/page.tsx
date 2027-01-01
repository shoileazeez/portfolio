import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { ArrowLeft, ArrowRight } from 'lucide-react'
import { SiteHeader } from '@/components/site/SiteHeader'
import { SiteFooter } from '@/components/site/SiteFooter'
import { Markdown } from '@/components/site/Markdown'
import { ViewTracker } from '@/components/site/ViewTracker'
import { getPersonalInfo, getPostBySlug, getPosts } from '@/lib/queries'
import { formatDate, readingMinutes } from '@/lib/format'

type PageProps = { params: Promise<{ slug: string }> }

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params
  const post = await getPostBySlug(slug)
  if (!post) return { title: 'Post not found' }

  return {
    title: post.title,
    description: post.excerpt || post.description,
    openGraph: {
      type: 'article',
      title: post.title,
      description: post.excerpt || post.description,
      ...(post.cover_image ? { images: [{ url: post.cover_image }] } : {}),
    },
  }
}

export default async function ArticlePage({ params }: PageProps) {
  const { slug } = await params
  const [post, posts, info] = await Promise.all([getPostBySlug(slug), getPosts(6), getPersonalInfo()])
  if (!post) notFound()

  const more = posts.filter((item) => item.slug !== post.slug).slice(0, 2)
  const minutes = readingMinutes(post.content)

  return (
    <>
      <SiteHeader />
      <ViewTracker slug={post.slug} />
      <main className="pb-24">
        <div className="shell pt-10 sm:pt-14">
          <Link
            href="/#writing"
            className="inline-flex items-center gap-2 text-sm text-muted-foreground transition-colors hover:text-foreground"
          >
            <ArrowLeft className="h-4 w-4" />
            All writing
          </Link>
        </div>

        <header className="shell mt-8 max-w-3xl border-b border-border pb-10">
          <div className="flex flex-wrap items-center gap-x-3 gap-y-2 font-mono text-xs uppercase tracking-[0.16em] text-muted-foreground">
            <span className="text-primary">Field note</span>
            <span aria-hidden="true">/</span>
            <time dateTime={post.date}>{formatDate(post.date)}</time>
            <span aria-hidden="true">/</span>
            <span>{post.read_time ? post.read_time : `${minutes} min read`}</span>
            {typeof post.views === 'number' ? (
              <>
                <span aria-hidden="true">/</span>
                <span>{post.views} views</span>
              </>
            ) : null}
          </div>

          <h1 className="display mt-5 text-[2.2rem] leading-[1.08] sm:text-5xl">{post.title}</h1>
          <p className="mt-5 text-lg leading-relaxed text-muted-foreground text-pretty">{post.excerpt || post.description}</p>

          <ul className="mt-7 flex flex-wrap gap-1.5">
            {(post.tags ?? []).map((tag) => (
              <li key={tag} className="rounded-full border border-border bg-card px-3 py-1 font-mono text-xs text-foreground/80">
                {tag}
              </li>
            ))}
          </ul>
        </header>

        {post.cover_image ? (
          <div className="shell mt-10 max-w-3xl">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={post.cover_image} alt="" className="aspect-[16/8] w-full rounded-2xl border border-border object-cover" />
          </div>
        ) : null}

        <article className="shell mt-12 max-w-3xl">
          <Markdown>{post.content ?? ''}</Markdown>
        </article>

        <div className="shell mt-16 max-w-3xl border-t border-border pt-10">
          <div className="flex flex-col gap-5 rounded-2xl border border-border bg-card p-7 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-center gap-4">
              {info?.avatar ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img src={info.avatar} alt="" className="h-12 w-12 rounded-xl border border-border object-cover" />
              ) : null}
              <div>
                <p className="text-sm font-semibold">{info?.name ?? 'Shoile Abdulazeez'}</p>
                <p className="mt-0.5 text-sm text-muted-foreground">Full-stack engineer · AI agents & automation</p>
              </div>
            </div>
            <Link
              href="/#contact"
              className="inline-flex items-center gap-2 self-start rounded-full bg-foreground px-4 py-2.5 text-sm font-semibold text-background transition-opacity hover:opacity-85"
            >
              Work with me
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          {more.length > 0 ? (
            <div className="mt-12">
              <p className="eyebrow">Keep reading</p>
              <ul className="mt-4 divide-y divide-border border-y border-border">
                {more.map((item) => (
                  <li key={item.id}>
                    <Link href={`/writing/${item.slug}`} className="group flex items-center justify-between gap-6 py-5">
                      <span>
                        <span className="block font-mono text-xs text-muted-foreground">{formatDate(item.date)}</span>
                        <span className="mt-1 block text-lg font-semibold tracking-[-0.015em] group-hover:text-primary">
                          {item.title}
                        </span>
                      </span>
                      <ArrowRight className="h-5 w-5 shrink-0 text-primary transition-transform group-hover:translate-x-1" />
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ) : null}
        </div>
      </main>
      <SiteFooter info={info} />
    </>
  )
}
