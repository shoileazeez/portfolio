import type { Metadata } from 'next'
import { AdminAuthWrapper } from '@/components/AdminAuthWrapper'
import { AdminDashboard } from '@/components/admin/AdminDashboard'
import { getPersonalInfo } from '@/lib/queries'

export const dynamic = 'force-dynamic'

export const metadata: Metadata = {
  title: 'Control room',
  robots: { index: false, follow: false },
}

export default async function AdminDashboardPage() {
  const info = await getPersonalInfo()
  return (
    <AdminAuthWrapper>
      <AdminDashboard avatar={info?.avatar ?? null} name={info?.name ?? 'Shoile Abdulazeez'} />
    </AdminAuthWrapper>
  )
}
