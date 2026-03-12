'use client'

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Progress } from '@/components/ui/progress'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { 
  CheckSquare, 
  Clock, 
  AlertCircle,
  Filter,
  Plus,
  Calendar,
  User,
  MoreVertical,
} from 'lucide-react'

export default function TasksPage() {
  const tasks = {
    pending: [
      { id: 1, title: 'مراجعة محتوى الندوة', deadline: 'غداً', points: 50, assignedBy: 'أحمد محمد', priority: 'high' },
      { id: 2, title: 'كتابة ملخص الكتاب', deadline: 'بعد 3 أيام', points: 100, assignedBy: 'سارة علي', priority: 'medium' },
      { id: 3, title: 'تصميم بوستر الفعالية', deadline: 'بعد أسبوع', points: 30, assignedBy: 'محمد حسن', priority: 'low' },
    ],
    in_progress: [
      { id: 4, title: 'تجهيز قاعة الندوة', deadline: 'اليوم', points: 20, assignedBy: 'أحمد محمد', priority: 'high' },
      { id: 5, title: 'تنظيم ملفات الأعضاء', deadline: 'غداً', points: 15, assignedBy: 'فاطمة أحمد', priority: 'medium' },
    ],
    done: [
      { id: 6, title: 'إرسال الدعوات', deadline: 'مكتمل', points: 10, assignedBy: 'أحمد محمد', completedAt: 'منذ ساعتين' },
      { id: 7, title: 'تحديث قاعدة البيانات', deadline: 'مكتمل', points: 25, assignedBy: 'عمر خالد', completedAt: 'منذ يوم' },
    ],
  }

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'high': return 'bg-red-100 text-red-700'
      case 'medium': return 'bg-yellow-100 text-yellow-700'
      case 'low': return 'bg-green-100 text-green-700'
      default: return 'bg-gray-100 text-gray-700'
    }
  }

  const TaskCard = ({ task, status }: { task: any; status: string }) => (
    <Card className={`border-r-4 ${
      status === 'pending' ? 'border-r-muted' :
      status === 'in_progress' ? 'border-r-sand' : 'border-r-primary'
    }`}>
      <CardContent className="p-4">
        <div className="flex items-start justify-between mb-3">
          <div className="flex-1">
            <h4 className="font-medium text-foreground mb-1">{task.title}</h4>
            <div className="flex items-center gap-3 text-sm text-muted-foreground">
              <div className="flex items-center gap-1">
                <Calendar className="h-3 w-3" />
                <span>{task.deadline}</span>
              </div>
              <div className="flex items-center gap-1">
                <User className="h-3 w-3" />
                <span>{task.assignedBy}</span>
              </div>
            </div>
          </div>
          <Badge className={getPriorityColor(task.priority)}>
            {task.priority === 'high' ? 'عاجل' : task.priority === 'medium' ? 'متوسط' : 'عادي'}
          </Badge>
        </div>
        <div className="flex items-center justify-between">
          <Badge variant="secondary" className="bg-gold/10 text-gold">
            +{task.points} نقطة
          </Badge>
          {status === 'pending' && (
            <Button size="sm" className="cta-button bg-primary hover:bg-primary-dark text-white">
              ابدأ المهمة
            </Button>
          )}
          {status === 'in_progress' && (
            <Button size="sm" className="cta-button bg-primary hover:bg-primary-dark text-white">
              أكمل
            </Button>
          )}
          {status === 'done' && (
            <Badge variant="secondary" className="bg-green-100 text-green-700">
              مكتمل
            </Badge>
          )}
        </div>
      </CardContent>
    </Card>
  )

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-foreground">مهامي</h1>
          <p className="text-muted-foreground mt-1">إدارة مهامك ومتابعة التقدم</p>
        </div>
        <div className="flex gap-3">
          <Button variant="outline">
            <Filter className="h-4 w-4 ml-2" />
            تصفية
          </Button>
          <Button className="cta-button bg-primary hover:bg-primary-dark text-white">
            <Plus className="h-4 w-4 ml-2" />
            مهمة جديدة
          </Button>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card>
          <CardContent className="p-4 flex items-center gap-4">
            <div className="w-12 h-12 bg-muted/20 rounded-lg flex items-center justify-center">
              <Clock className="h-6 w-6 text-muted-foreground" />
            </div>
            <div>
              <p className="text-2xl font-bold text-foreground">{tasks.pending.length}</p>
              <p className="text-sm text-muted-foreground">مهمة معلقة</p>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4 flex items-center gap-4">
            <div className="w-12 h-12 bg-sand/20 rounded-lg flex items-center justify-center">
              <AlertCircle className="h-6 w-6 text-sand" />
            </div>
            <div>
              <p className="text-2xl font-bold text-foreground">{tasks.in_progress.length}</p>
              <p className="text-sm text-muted-foreground">قيد التنفيذ</p>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4 flex items-center gap-4">
            <div className="w-12 h-12 bg-primary/20 rounded-lg flex items-center justify-center">
              <CheckSquare className="h-6 w-6 text-primary" />
            </div>
            <div>
              <p className="text-2xl font-bold text-foreground">{tasks.done.length}</p>
              <p className="text-sm text-muted-foreground">مكتملة</p>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Tasks Tabs */}
      <Tabs defaultValue="pending">
        <TabsList>
          <TabsTrigger value="pending">
            معلقة ({tasks.pending.length})
          </TabsTrigger>
          <TabsTrigger value="in_progress">
            قيد التنفيذ ({tasks.in_progress.length})
          </TabsTrigger>
          <TabsTrigger value="done">
            مكتملة ({tasks.done.length})
          </TabsTrigger>
        </TabsList>

        <TabsContent value="pending" className="mt-6">
          <div className="space-y-4">
            {tasks.pending.map((task) => (
              <TaskCard key={task.id} task={task} status="pending" />
            ))}
          </div>
        </TabsContent>

        <TabsContent value="in_progress" className="mt-6">
          <div className="space-y-4">
            {tasks.in_progress.map((task) => (
              <TaskCard key={task.id} task={task} status="in_progress" />
            ))}
          </div>
        </TabsContent>

        <TabsContent value="done" className="mt-6">
          <div className="space-y-4">
            {tasks.done.map((task) => (
              <TaskCard key={task.id} task={task} status="done" />
            ))}
          </div>
        </TabsContent>
      </Tabs>
    </div>
  )
}
