import type { Metadata } from 'next'
import { AdminLogin } from '@/components/admin/AdminLogin'
import { getPersonalInfo } from '@/lib/queries'

export const dynamic = 'force-dynamic'

export const metadata: Metadata = {
  title: 'Admin sign in',
  robots: { index: false, follow: false },
}

export default async function AdminPage() {
  const info = await getPersonalInfo()
  return <AdminLogin avatar={info?.avatar ?? null} name={info?.name ?? 'Shoile Abdulazeez'} />
}
