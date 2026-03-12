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
  Mail,
  Phone,
  MoreVertical,
  Edit,
  Trash2,
  UserPlus,
} from 'lucide-react'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'

export default function TeamPage() {
  const teamMembers = [
    { id: 1, name: 'أحمد محمد', email: 'ahmed@example.com', role: 'قائد الفريق', specialization: 'tech', status: 'active', joinedAt: 'يناير 2024' },
    { id: 2, name: 'سارة علي', email: 'sara@example.com', role: 'عضو', specialization: 'hr', status: 'active', joinedAt: 'فبراير 2024' },
    { id: 3, name: 'محمد حسن', email: 'mohamed@example.com', role: 'عضو', specialization: 'pr', status: 'active', joinedAt: 'مارس 2024' },
    { id: 4, name: 'فاطمة أحمد', email: 'fatma@example.com', role: 'عضو', specialization: 'media', status: 'inactive', joinedAt: 'أبريل 2024' },
    { id: 5, name: 'عمر خالد', email: 'omar@example.com', role: 'عضو', specialization: 'marketing', status: 'active', joinedAt: 'مايو 2024' },
  ]

  const getSpecializationLabel = (spec: string) => {
    const labels: Record<string, string> = {
      tech: 'تقني',
      hr: 'موارد بشرية',
      pr: 'علاقات عامة',
      media: 'إعلام',
      marketing: 'تسويق',
    }
    return labels[spec] || spec
  }

  const getSpecializationColor = (spec: string) => {
    const colors: Record<string, string> = {
      tech: 'bg-blue-100 text-blue-700',
      hr: 'bg-purple-100 text-purple-700',
      pr: 'bg-green-100 text-green-700',
      media: 'bg-orange-100 text-orange-700',
      marketing: 'bg-pink-100 text-pink-700',
    }
    return colors[spec] || 'bg-gray-100 text-gray-700'
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-foreground">إدارة الفريق</h1>
          <p className="text-muted-foreground mt-1">إدارة أعضاء الفريق والصلاحيات</p>
        </div>
        <Button className="cta-button bg-primary hover:bg-primary-dark text-white">
          <UserPlus className="h-4 w-4 ml-2" />
          إضافة عضو
        </Button>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card>
          <CardContent className="p-4 text-center">
            <p className="text-3xl font-bold text-foreground">{teamMembers.length}</p>
            <p className="text-sm text-muted-foreground">إجمالي الأعضاء</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4 text-center">
            <p className="text-3xl font-bold text-primary">{teamMembers.filter(m => m.status === 'active').length}</p>
            <p className="text-sm text-muted-foreground">أعضاء نشطين</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4 text-center">
            <p className="text-3xl font-bold text-sand">3</p>
            <p className="text-sm text-muted-foreground">تخصصات</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4 text-center">
            <p className="text-3xl font-bold text-gold">12</p>
            <p className="text-sm text-muted-foreground">مهام مكتملة</p>
          </CardContent>
        </Card>
      </div>

      {/* Search and Filters */}
      <Card>
        <CardContent className="p-4">
          <div className="flex items-center gap-4">
            <div className="relative flex-1">
              <Search className="absolute right-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input placeholder="ابحث عن عضو..." className="pr-10" />
            </div>
            <Button variant="outline">تصفية</Button>
          </div>
        </CardContent>
      </Card>

      {/* Team Members List */}
      <Card>
        <CardHeader>
          <CardTitle>أعضاء الفريق</CardTitle>
          <CardDescription>قائمة بجميع أعضاء الفريق</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {teamMembers.map((member) => (
              <div 
                key={member.id} 
                className="flex items-center justify-between p-4 bg-cream rounded-lg hover:bg-cream/80 transition-colors"
              >
                <div className="flex items-center gap-4">
                  <Avatar className="h-12 w-12 border-2 border-primary">
                    <AvatarFallback className="bg-primary text-white">
                      {member.name.charAt(0)}
                    </AvatarFallback>
                  </Avatar>
                  <div>
                    <div className="flex items-center gap-2">
                      <h4 className="font-medium text-foreground">{member.name}</h4>
                      {member.role === 'قائد الفريق' && (
                        <Badge className="bg-gold text-white">قائد</Badge>
                      )}
                    </div>
                    <p className="text-sm text-muted-foreground">{member.email}</p>
                  </div>
                </div>

                <div className="flex items-center gap-4">
                  <Badge className={getSpecializationColor(member.specialization)}>
                    {getSpecializationLabel(member.specialization)}
                  </Badge>
                  <Badge variant={member.status === 'active' ? 'default' : 'secondary'}>
                    {member.status === 'active' ? 'نشط' : 'غير نشط'}
                  </Badge>
                  <span className="text-sm text-muted-foreground hidden md:block">
                    {member.joinedAt}
                  </span>
                  <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                      <Button variant="ghost" size="icon">
                        <MoreVertical className="h-4 w-4" />
                      </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="start">
                      <DropdownMenuItem>
                        <Edit className="h-4 w-4 ml-2" />
                        تعديل
                      </DropdownMenuItem>
                      <DropdownMenuItem>
                        <Mail className="h-4 w-4 ml-2" />
                        إرسال رسالة
                      </DropdownMenuItem>
                      <DropdownMenuSeparator />
                      <DropdownMenuItem className="text-destructive">
                        <Trash2 className="h-4 w-4 ml-2" />
                        إزالة
                      </DropdownMenuItem>
                    </DropdownMenuContent>
                  </DropdownMenu>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
