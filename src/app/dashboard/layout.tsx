'use client'

import { Navbar } from '@/components/layout/Navbar'
import { Footer } from '@/components/layout/Footer'
import { SidebarDashboard } from '@/components/dashboard/SidebarDashboard'

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <div className="min-h-screen flex flex-col bg-cream">
      <Navbar user={{ name: 'أحمد محمد', email: 'ahmed@example.com', role: 'volunteer' }} />
      <div className="flex-1 flex">
        <SidebarDashboard />
        <main className="flex-1 p-6">
          {children}
        </main>
      </div>
    </div>
  )
}
