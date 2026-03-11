'use client'

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Progress } from '@/components/ui/progress'
import { Badge } from '@/components/ui/badge'
import { 
  CheckSquare, 
  Calendar, 
  MessageSquare, 
  Trophy, 
  Bell, 
  Clock,
  TrendingUp,
  Users,
  BookOpen,
} from 'lucide-react'

export default function DashboardPage() {
  const upcomingTasks = [
    { id: 1, title: 'مراجعة محتوى الندوة', deadline: 'غداً', points: 50, status: 'pending' },
    { id: 2, title: 'تصميم بوستر الفعالية', deadline: 'بعد 3 أيام', points: 30, status: 'in_progress' },
    { id: 3, title: 'كتابة ملخص الكتاب', deadline: 'بعد أسبوع', points: 100, status: 'pending' },
  ]

  const recentActivities = [
    { id: 1, action: 'أكملت مهمة', detail: 'تجهيز قاعة الندوة', time: 'منذ ساعتين', points: 20 },
    { id: 2, action: 'شاركت في', detail: 'مناقشة كتاب الشهر', time: 'منذ يوم', points: 10 },
    { id: 3, action: 'حصلت على', detail: 'شارة القارئ النشط', time: 'منذ 3 أيام', points: 0 },
  ]

  const notifications = [
    { id: 1, title: 'فعالية جديدة', message: 'ندوة الأدب العربي المعاصر', time: 'منذ ساعة', unread: true },
    { id: 2, title: 'تذكير', message: 'موعد تسليم المهمة غداً', time: 'منذ 3 ساعات', unread: true },
    { id: 3, title: 'إنجاز جديد', message: 'حصلت على 50 نقطة!', time: 'منذ يوم', unread: false },
  ]

  return (
    <div className="space-y-6">
      {/* Welcome Section */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-foreground">مرحباً، أحمد! 👋</h1>
          <p className="text-muted-foreground mt-1">إليك ملخص نشاطاتك ومهامك</p>
        </div>
        <Button className="cta-button bg-primary hover:bg-primary-dark text-white">
          <TrendingUp className="h-4 w-4 ml-2" />
          تقرير الأداء
        </Button>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <Card className="border-r-4 border-r-primary">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">المهام المكتملة</p>
                <p className="text-3xl font-bold text-foreground">12</p>
              </div>
              <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center">
                <CheckSquare className="h-6 w-6 text-primary" />
              </div>
            </div>
            <Progress value={75} className="mt-3 h-2" />
            <p className="text-xs text-muted-foreground mt-1">75% من المهام الشهرية</p>
          </CardContent>
        </Card>

        <Card className="border-r-4 border-r-sand">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">النقاط المكتسبة</p>
                <p className="text-3xl font-bold text-foreground">250</p>
              </div>
              <div className="w-12 h-12 bg-sand/10 rounded-lg flex items-center justify-center">
                <Trophy className="h-6 w-6 text-sand" />
              </div>
            </div>
            <p className="text-xs text-muted-foreground mt-3">+50 هذا الأسبوع</p>
          </CardContent>
        </Card>

        <Card className="border-r-4 border-r-gold">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">الفعاليات المشارك فيها</p>
                <p className="text-3xl font-bold text-foreground">5</p>
              </div>
              <div className="w-12 h-12 bg-gold/10 rounded-lg flex items-center justify-center">
                <Calendar className="h-6 w-6 text-gold" />
              </div>
            </div>
            <p className="text-xs text-muted-foreground mt-3">2 قادمة هذا الشهر</p>
          </CardContent>
        </Card>

        <Card className="border-r-4 border-r-primary-dark">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">الكتب المقروءة</p>
                <p className="text-3xl font-bold text-foreground">8</p>
              </div>
              <div className="w-12 h-12 bg-primary-dark/10 rounded-lg flex items-center justify-center">
                <BookOpen className="h-6 w-6 text-primary-dark" />
              </div>
            </div>
            <p className="text-xs text-muted-foreground mt-3">كتاب قيد القراءة</p>
          </CardContent>
        </Card>
      </div>

      {/* Main Content */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Tasks */}
        <Card className="lg:col-span-2">
          <CardHeader>
            <div className="flex items-center justify-between">
              <div>
                <CardTitle className="flex items-center gap-2">
                  <CheckSquare className="h-5 w-5 text-primary" />
                  المهام القادمة
                </CardTitle>
                <CardDescription>مهامك المعلقة والمتأخرة</CardDescription>
              </div>
              <Button variant="outline" size="sm">عرض الكل</Button>
            </div>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {upcomingTasks.map((task) => (
                <div 
                  key={task.id} 
                  className="flex items-center justify-between p-4 bg-cream rounded-lg border border-border hover:border-primary transition-colors"
                >
                  <div className="flex items-center gap-4">
                    <div className={`w-3 h-3 rounded-full ${
                      task.status === 'in_progress' ? 'bg-sand' : 'bg-muted'
                    }`} />
                    <div>
                      <h4 className="font-medium text-foreground">{task.title}</h4>
                      <div className="flex items-center gap-2 text-sm text-muted-foreground">
                        <Clock className="h-4 w-4" />
                        <span>{task.deadline}</span>
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <Badge variant="secondary" className="bg-gold/10 text-gold">
                      +{task.points} نقطة
                    </Badge>
                    <Button size="sm" className="cta-button bg-primary hover:bg-primary-dark text-white">
                      ابدأ
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Notifications */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Bell className="h-5 w-5 text-primary" />
              الإشعارات
            </CardTitle>
            <CardDescription>آخر التحديثات</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {notifications.map((notif) => (
                <div 
                  key={notif.id} 
                  className={`p-3 rounded-lg ${notif.unread ? 'bg-primary/5 border-r-2 border-r-primary' : 'bg-muted/50'}`}
                >
                  <div className="flex items-center justify-between mb-1">
                    <h4 className="font-medium text-sm text-foreground">{notif.title}</h4>
                    <span className="text-xs text-muted-foreground">{notif.time}</span>
                  </div>
                  <p className="text-sm text-muted-foreground">{notif.message}</p>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Recent Activities */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <TrendingUp className="h-5 w-5 text-primary" />
            النشاطات الأخيرة
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {recentActivities.map((activity) => (
              <div key={activity.id} className="flex items-center gap-4 p-4 bg-cream rounded-lg">
                <div className="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center">
                  <Trophy className="h-5 w-5 text-primary" />
                </div>
                <div>
                  <p className="font-medium text-foreground">{activity.action}</p>
                  <p className="text-sm text-muted-foreground">{activity.detail}</p>
                  <div className="flex items-center gap-2 mt-1">
                    <span className="text-xs text-muted-foreground">{activity.time}</span>
                    {activity.points > 0 && (
                      <Badge variant="secondary" className="text-xs">+{activity.points} نقطة</Badge>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
