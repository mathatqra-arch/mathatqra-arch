'use client'

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Input } from '@/components/ui/input'
import { Avatar, AvatarFallback } from '@/components/ui/avatar'
import { 
  Users,
  Search,
  Plus,
  Edit,
  Trash2,
  UserPlus,
  Shield,
  ArrowUpDown,
} from 'lucide-react'
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'

export default function AdminMembersPage() {
  const members = [
    { id: 1, name: 'أحمد محمد', email: 'ahmed@example.com', role: 'admin', specialization: 'tech', status: 'active', joinedAt: 'يناير 2024', points: 450 },
    { id: 2, name: 'سارة علي', email: 'sara@example.com', role: 'hr', specialization: 'hr', status: 'active', joinedAt: 'فبراير 2024', points: 320 },
    { id: 3, name: 'محمد حسن', email: 'mohamed@example.com', role: 'lead', specialization: 'pr', status: 'active', joinedAt: 'مارس 2024', points: 280 },
    { id: 4, name: 'فاطمة أحمد', email: 'fatma@example.com', role: 'volunteer', specialization: 'media', status: 'inactive', joinedAt: 'أبريل 2024', points: 150 },
    { id: 5, name: 'عمر خالد', email: 'omar@example.com', role: 'member', specialization: null, status: 'active', joinedAt: 'مايو 2024', points: 80 },
    { id: 6, name: 'نور الدين', email: 'nour@example.com', role: 'volunteer', specialization: 'marketing', status: 'active', joinedAt: 'يونيو 2024', points: 200 },
  ]

  const getRoleBadge = (role: string) => {
    const roles: Record<string, { label: string; class: string }> = {
      admin: { label: 'مدير', class: 'bg-red-100 text-red-700' },
      hr: { label: 'HR', class: 'bg-purple-100 text-purple-700' },
      lead: { label: 'قائد', class: 'bg-blue-100 text-blue-700' },
      volunteer: { label: 'متطوع', class: 'bg-green-100 text-green-700' },
      member: { label: 'عضو', class: 'bg-gray-100 text-gray-700' },
    }
    return roles[role] || { label: role, class: 'bg-gray-100 text-gray-700' }
  }

  const roleInfo = getRoleBadge('admin')

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-foreground">إدارة الأعضاء</h1>
          <p className="text-muted-foreground mt-1">إدارة جميع أعضاء المنصة والصلاحيات</p>
        </div>
        <Button className="cta-button bg-primary hover:bg-primary-dark text-white">
          <UserPlus className="h-4 w-4 ml-2" />
          إضافة عضو جديد
        </Button>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
        <Card>
          <CardContent className="p-4 text-center">
            <p className="text-2xl font-bold text-foreground">{members.length}</p>
            <p className="text-xs text-muted-foreground">إجمالي الأعضاء</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4 text-center">
            <p className="text-2xl font-bold text-primary">1</p>
            <p className="text-xs text-muted-foreground">مديرين</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4 text-center">
            <p className="text-2xl font-bold text-purple-600">1</p>
            <p className="text-xs text-muted-foreground">HR</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4 text-center">
            <p className="text-2xl font-bold text-blue-600">1</p>
            <p className="text-xs text-muted-foreground">قادة</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4 text-center">
            <p className="text-2xl font-bold text-green-600">{members.filter(m => m.status === 'active').length}</p>
            <p className="text-xs text-muted-foreground">نشطين</p>
          </CardContent>
        </Card>
      </div>

      {/* Search and Filters */}
      <Card>
        <CardContent className="p-4">
          <div className="flex flex-col md:flex-row items-center gap-4">
            <div className="relative flex-1 w-full">
              <Search className="absolute right-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input placeholder="ابحث بالاسم أو البريد الإلكتروني..." className="pr-10" />
            </div>
            <div className="flex gap-2 w-full md:w-auto">
              <Button variant="outline" className="flex-1 md:flex-none">تصفية</Button>
              <Button variant="outline" className="flex-1 md:flex-none">تصدير</Button>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Members Table */}
      <Card>
        <CardContent className="p-0">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead className="text-right">
                  <Button variant="ghost" size="sm" className="gap-1">
                    العضو
                    <ArrowUpDown className="h-3 w-3" />
                  </Button>
                </TableHead>
                <TableHead className="text-right">الدور</TableHead>
                <TableHead className="text-right hidden md:table-cell">التخصص</TableHead>
                <TableHead className="text-right hidden md:table-cell">الحالة</TableHead>
                <TableHead className="text-right hidden md:table-cell">النقاط</TableHead>
                <TableHead className="text-right hidden md:table-cell">تاريخ الانضمام</TableHead>
                <TableHead className="text-right">الإجراءات</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {members.map((member) => {
                const role = getRoleBadge(member.role)
                return (
                  <TableRow key={member.id}>
                    <TableCell>
                      <div className="flex items-center gap-3">
                        <Avatar className="h-9 w-9">
                          <AvatarFallback className="bg-primary text-white text-sm">
                            {member.name.charAt(0)}
                          </AvatarFallback>
                        </Avatar>
                        <div>
                          <p className="font-medium text-foreground">{member.name}</p>
                          <p className="text-xs text-muted-foreground">{member.email}</p>
                        </div>
                      </div>
                    </TableCell>
                    <TableCell>
                      <Badge className={role.class}>{role.label}</Badge>
                    </TableCell>
                    <TableCell className="hidden md:table-cell">
                      {member.specialization || '-'}
                    </TableCell>
                    <TableCell className="hidden md:table-cell">
                      <Badge variant={member.status === 'active' ? 'default' : 'secondary'}>
                        {member.status === 'active' ? 'نشط' : 'غير نشط'}
                      </Badge>
                    </TableCell>
                    <TableCell className="hidden md:table-cell">
                      <span className="font-medium">{member.points}</span>
                    </TableCell>
                    <TableCell className="hidden md:table-cell text-muted-foreground">
                      {member.joinedAt}
                    </TableCell>
                    <TableCell>
                      <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                          <Button variant="ghost" size="icon">
                            <Shield className="h-4 w-4" />
                          </Button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align="start">
                          <DropdownMenuItem>
                            <Edit className="h-4 w-4 ml-2" />
                            تعديل الصلاحيات
                          </DropdownMenuItem>
                          <DropdownMenuItem>
                            ترقية إلى متطوع
                          </DropdownMenuItem>
                          <DropdownMenuSeparator />
                          <DropdownMenuItem className="text-destructive">
                            <Trash2 className="h-4 w-4 ml-2" />
                            حذف العضو
                          </DropdownMenuItem>
                        </DropdownMenuContent>
                      </DropdownMenu>
                    </TableCell>
                  </TableRow>
                )
              })}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  )
}
