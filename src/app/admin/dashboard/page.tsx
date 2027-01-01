import type { Metadata } from 'next'
import { AdminAuthWrapper } from '@/components/AdminAuthWrapper'
import { AdminDashboard } from '@/components/admin/AdminDashboard'

export const metadata: Metadata = {
  title: 'Control room',
  robots: { index: false, follow: false },
}

export default function AdminDashboardPage() {
  return (
    <AdminAuthWrapper>
      <AdminDashboard />
    </AdminAuthWrapper>
  )
}
