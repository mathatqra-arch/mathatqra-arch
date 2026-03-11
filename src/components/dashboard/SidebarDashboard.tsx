'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { cn } from '@/lib/utils'
import {
  LayoutDashboard,
  CheckSquare,
  Calendar,
  MessageSquare,
  Users,
  UserPlus,
  UserCheck,
  Settings,
  BookOpen,
  Trophy,
} from 'lucide-react'

const sidebarLinks = [
  { href: '/dashboard', icon: LayoutDashboard, label: 'الرئيسية', roles: ['volunteer', 'lead', 'hr', 'admin'] },
  { href: '/dashboard/tasks', icon: CheckSquare, label: 'مهامي', roles: ['volunteer', 'lead', 'hr', 'admin'] },
  { href: '/dashboard/events', icon: Calendar, label: 'الفعاليات', roles: ['volunteer', 'lead', 'hr', 'admin'] },
  { href: '/dashboard/posts', icon: MessageSquare, label: 'المنشورات', roles: ['volunteer', 'lead', 'hr', 'admin'] },
  { href: '/dashboard/team', icon: Users, label: 'إدارة الفريق', roles: ['lead', 'admin'] },
  { href: '/dashboard/assign', icon: UserPlus, label: 'توزيع المهام', roles: ['lead', 'admin'] },
  { href: '/dashboard/hr', icon: UserCheck, label: 'تقارير HR', roles: ['hr', 'admin'] },
  { href: '/admin/members', icon: Users, label: 'إدارة الأعضاء', roles: ['admin'] },
  { href: '/admin/content', icon: Settings, label: 'إدارة المحتوى', roles: ['admin'] },
]

export function SidebarDashboard() {
  const pathname = usePathname()
  const userRole = 'volunteer' // This would come from auth context

  const filteredLinks = sidebarLinks.filter(link => link.roles.includes(userRole))

  return (
    <aside className="w-64 bg-white border-l border-border min-h-[calc(100vh-4rem)] p-4 hidden md:block">
      <nav className="space-y-2">
        {filteredLinks.map((link) => (
          <Link
            key={link.href}
            href={link.href}
            className={cn(
              'flex items-center gap-3 px-4 py-3 rounded-lg transition-colors',
              pathname === link.href
                ? 'bg-primary text-white'
                : 'text-foreground hover:bg-primary/10 hover:text-primary'
            )}
          >
            <link.icon className="h-5 w-5" />
            <span className="font-medium">{link.label}</span>
          </Link>
        ))}
      </nav>

      {/* Quick Stats */}
      <div className="mt-8 p-4 bg-primary/5 rounded-lg">
        <div className="flex items-center gap-2 mb-3">
          <Trophy className="h-5 w-5 text-gold" />
          <span className="font-medium">نقاطك</span>
        </div>
        <div className="text-3xl font-bold text-primary">250</div>
        <div className="text-sm text-muted-foreground mt-1">المستوى: متطوع نشط</div>
      </div>

      {/* Reading Progress */}
      <div className="mt-4 p-4 bg-sand/10 rounded-lg">
        <div className="flex items-center gap-2 mb-3">
          <BookOpen className="h-5 w-5 text-sand" />
          <span className="font-medium">كتاب الشهر</span>
        </div>
        <div className="text-sm text-muted-foreground">مقدمة ابن خلدون</div>
        <div className="mt-2 h-2 bg-border rounded-full overflow-hidden">
          <div className="h-full bg-sand rounded-full" style={{ width: '60%' }} />
        </div>
        <div className="text-xs text-muted-foreground mt-1">60% مكتمل</div>
      </div>
    </aside>
  )
}
