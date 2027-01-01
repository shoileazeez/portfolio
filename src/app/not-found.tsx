import Link from 'next/link'
import { ArrowLeft } from 'lucide-react'
import { SiteHeader } from '@/components/site/SiteHeader'
import { SiteFooter } from '@/components/site/SiteFooter'
import { getPersonalInfo } from '@/lib/queries'

export default async function NotFound() {
  const info = await getPersonalInfo()

  return (
    <>
      <SiteHeader avatar={info?.avatar} name={info?.name} />
      <main className="shell flex min-h-[60vh] flex-col justify-center py-24">
        <p className="font-mono text-xs uppercase tracking-[0.18em] text-primary">Error 404</p>
        <h1 className="display mt-4 max-w-2xl text-4xl sm:text-6xl">This page was never deployed.</h1>
        <p className="mt-5 max-w-md text-base leading-relaxed text-muted-foreground">
          The link may be old, or the work it pointed to has moved. Everything currently live is on the home page.
        </p>
        <Link
          href="/"
          className="mt-8 inline-flex w-fit items-center gap-2 rounded-full bg-foreground px-5 py-3 text-sm font-semibold text-background transition-opacity hover:opacity-85"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to the portfolio
        </Link>
      </main>
      <SiteFooter info={info} />
    </>
  )
}
