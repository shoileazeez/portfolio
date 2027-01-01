import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound, redirect } from 'next/navigation'
import { ArrowLeft, ArrowRight, ArrowUpRight } from 'lucide-react'
import { SiteHeader } from '@/components/site/SiteHeader'
import { SiteFooter } from '@/components/site/SiteFooter'
import { Markdown } from '@/components/site/Markdown'
import { ReadingProgress } from '@/components/site/ReadingProgress'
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
  const [post, posts, info] = await Promise.all([getPostBySlug(slug), getPosts(8), getPersonalInfo()])
  if (!post) notFound()
  if (post.external_url) redirect(post.external_url)

  const more = posts.filter((item) => item.slug !== post.slug).slice(0, 3)
  const minutes = readingMinutes(post.content)
  const stats = [
    { label: 'Published', value: formatDate(post.date) },
    { label: 'Reading time', value: post.read_time || `${minutes} min` },
    { label: 'Views', value: String(post.views ?? 0) },
  ]

  return (
    <>
      <SiteHeader avatar={info?.avatar} name={info?.name} />
      <ViewTracker slug={post.slug} />
      <ReadingProgress />

      <main className="pb-24 pt-10 sm:pt-14">
        <div className="shell">
          <div className="max-w-3xl">
            <Link
              href="/#writing"
              className="inline-flex items-center gap-2 text-sm text-muted-foreground transition-colors hover:text-foreground"
            >
              <ArrowLeft className="h-4 w-4" />
              All writing
            </Link>

            <header className="mt-8">
              <div className="flex items-center gap-3">
                <span className="h-1.5 w-1.5 rounded-full bg-primary" aria-hidden="true" />
                <span className="eyebrow text-foreground">Field note</span>
              </div>

              <h1 className="display mt-6 text-[2.2rem] leading-[1.02] sm:text-[3rem]">{post.title}</h1>
              <p className="mt-6 text-lg leading-relaxed text-muted-foreground text-pretty">
                {post.excerpt || post.description}
              </p>

              <dl className="mt-9 grid max-w-lg grid-cols-3 gap-6 border-t border-border pt-6">
                {stats.map((stat) => (
                  <div key={stat.label}>
                    <dt className="font-mono text-xs uppercase tracking-[0.18em] text-muted-foreground">{stat.label}</dt>
                    <dd className="mt-1.5 text-sm font-medium">{stat.value}</dd>
                  </div>
                ))}
              </dl>
            </header>

            {post.cover_image ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                src={post.cover_image}
                alt=""
                className="mt-10 aspect-[16/8] w-full rounded-2xl border border-border object-cover"
              />
            ) : null}

            <article id="article-body" className="mt-12">
              <Markdown>{post.content ?? ''}</Markdown>

              <div className="mt-10 flex flex-wrap gap-1.5">
                {(post.tags ?? []).map((tag) => (
                  <span
                    key={tag}
                    className="rounded-full border border-border px-3 py-1 font-mono text-xs text-muted-foreground"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </article>

            <div className="mt-14 border-t border-border pt-10">
              <div className="flex flex-col gap-6 rounded-2xl border border-border bg-card p-7 sm:flex-row sm:items-center sm:justify-between">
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
                  className="inline-flex items-center gap-2 self-start rounded-full bg-primary px-5 py-2.5 text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary/90"
                >
                  Work with me
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>

              {more.length > 0 ? (
                <div className="mt-12">
                  <p className="eyebrow">Keep reading</p>
                  <ul className="mt-5 divide-y divide-border border-y border-border">
                    {more.map((item) =>
                      item.external_url ? (
                        <li key={item.id}>
                          <a
                            href={item.external_url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="group flex items-center justify-between gap-6 py-5"
                          >
                            <span>
                              <span className="block font-mono text-xs uppercase tracking-[0.16em] text-primary">
                                LinkedIn article
                              </span>
                              <span className="mt-1.5 block text-lg font-semibold tracking-[-0.02em] group-hover:text-primary">
                                {item.title}
                              </span>
                            </span>
                            <ArrowUpRight className="h-5 w-5 shrink-0 text-primary transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                          </a>
                        </li>
                      ) : (
                        <li key={item.id}>
                          <Link href={`/writing/${item.slug}`} className="group flex items-center justify-between gap-6 py-5">
                            <span>
                              <span className="block font-mono text-xs text-muted-foreground">{formatDate(item.date)}</span>
                              <span className="mt-1.5 block text-lg font-semibold tracking-[-0.02em] group-hover:text-primary">
                                {item.title}
                              </span>
                            </span>
                            <ArrowRight className="h-5 w-5 shrink-0 text-primary transition-transform group-hover:translate-x-1" />
                          </Link>
                        </li>
                      ),
                    )}
                  </ul>
                </div>
              ) : null}
            </div>
          </div>
        </div>
      </main>
      <SiteFooter info={info} />
    </>
  )
}
