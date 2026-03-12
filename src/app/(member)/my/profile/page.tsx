'use client'

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Badge } from '@/components/ui/badge'
import { Progress } from '@/components/ui/progress'
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { 
  User, 
  Mail, 
  Calendar, 
  BookOpen, 
  Trophy, 
  Settings, 
  Camera,
  Save,
} from 'lucide-react'

export default function ProfilePage() {
  const user = {
    name: 'أحمد محمد',
    email: 'ahmed@example.com',
    role: 'volunteer',
    specialization: 'tech',
    joined_at: 'يناير 2024',
    points: 250,
    books_read: 8,
    events_attended: 12,
  }

  const achievements = [
    { title: 'القارئ النشط', description: 'قراءة 5 كتب', icon: BookOpen, earned: true },
    { title: 'المشارك', description: 'حضور 10 فعاليات', icon: Calendar, earned: true },
    { title: 'المتميز', description: 'الحصول على 200 نقطة', icon: Trophy, earned: true },
    { title: 'المبدع', description: 'إضافة 10 توصيات', icon: User, earned: false },
  ]

  const readingHistory = [
    { title: 'مقدمة ابن خلدون', author: 'ابن خلدون', status: 'reading', progress: 60 },
    { title: 'ألف ليلة وليلة', author: 'مجهول', status: 'finished', progress: 100 },
    { title: 'رواية الطريق', author: 'نجيب محفوظ', status: 'finished', progress: 100 },
  ]

  return (
    <div className="min-h-screen bg-cream p-6">
      <div className="max-w-4xl mx-auto space-y-6">
        {/* Profile Header */}
        <Card className="border-r-4 border-r-primary">
          <CardContent className="p-6">
            <div className="flex flex-col md:flex-row items-start gap-6">
              <div className="relative">
                <Avatar className="w-24 h-24 border-4 border-primary">
                  <AvatarFallback className="text-2xl bg-primary text-white">
                    {user.name.charAt(0)}
                  </AvatarFallback>
                </Avatar>
                <Button size="icon" className="absolute bottom-0 left-0 rounded-full w-8 h-8 bg-primary hover:bg-primary-dark">
                  <Camera className="h-4 w-4" />
                </Button>
              </div>
              <div className="flex-1">
                <div className="flex items-center gap-3 mb-2">
                  <h1 className="text-2xl font-bold text-foreground">{user.name}</h1>
                  <Badge className="bg-primary text-white">متطوع</Badge>
                </div>
                <p className="text-muted-foreground mb-2">{user.email}</p>
                <div className="flex items-center gap-4 text-sm text-muted-foreground">
                  <div className="flex items-center gap-1">
                    <Calendar className="h-4 w-4" />
                    <span>عضو منذ {user.joined_at}</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <Trophy className="h-4 w-4 text-gold" />
                    <span>{user.points} نقطة</span>
                  </div>
                </div>
              </div>
              <Button variant="outline">
                <Settings className="h-4 w-4 ml-2" />
                الإعدادات
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Stats */}
        <div className="grid grid-cols-3 gap-4">
          <Card>
            <CardContent className="p-4 text-center">
              <BookOpen className="h-8 w-8 text-primary mx-auto mb-2" />
              <div className="text-2xl font-bold text-foreground">{user.books_read}</div>
              <div className="text-sm text-muted-foreground">كتاب مقروء</div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-4 text-center">
              <Calendar className="h-8 w-8 text-sand mx-auto mb-2" />
              <div className="text-2xl font-bold text-foreground">{user.events_attended}</div>
              <div className="text-sm text-muted-foreground">فعالية</div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-4 text-center">
              <Trophy className="h-8 w-8 text-gold mx-auto mb-2" />
              <div className="text-2xl font-bold text-foreground">{user.points}</div>
              <div className="text-sm text-muted-foreground">نقطة</div>
            </CardContent>
          </Card>
        </div>

        {/* Tabs */}
        <Tabs defaultValue="edit">
          <TabsList className="grid w-full grid-cols-3">
            <TabsTrigger value="edit">تعديل الملف</TabsTrigger>
            <TabsTrigger value="achievements">الإنجازات</TabsTrigger>
            <TabsTrigger value="history">سجل القراءة</TabsTrigger>
          </TabsList>

          <TabsContent value="edit">
            <Card>
              <CardHeader>
                <CardTitle>تعديل البيانات الشخصية</CardTitle>
                <CardDescription>قم بتحديث معلوماتك الشخصية</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="name">الاسم الكامل</Label>
                    <Input id="name" defaultValue={user.name} />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="email">البريد الإلكتروني</Label>
                    <Input id="email" type="email" defaultValue={user.email} />
                  </div>
                </div>
                <div className="grid md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="phone">رقم الهاتف</Label>
                    <Input id="phone" type="tel" placeholder="أدخل رقم هاتفك" />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="specialization">التخصص</Label>
                    <Input id="specialization" defaultValue="تقني" />
                  </div>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="bio">نبذة عنك</Label>
                  <textarea 
                    id="bio" 
                    className="w-full min-h-[100px] p-3 rounded-md border border-input bg-background"
                    placeholder="اكتب نبذة عن نفسك..."
                  />
                </div>
                <Button className="cta-button bg-primary hover:bg-primary-dark text-white">
                  <Save className="h-4 w-4 ml-2" />
                  حفظ التغييرات
                </Button>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="achievements">
            <Card>
              <CardHeader>
                <CardTitle>الإنجازات والشارات</CardTitle>
                <CardDescription>شاراتك وإنجازاتك في المنصة</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid md:grid-cols-2 gap-4">
                  {achievements.map((achievement, index) => (
                    <div 
                      key={index} 
                      className={`flex items-center gap-4 p-4 rounded-lg border ${
                        achievement.earned ? 'bg-primary/5 border-primary' : 'bg-muted/50 border-muted'
                      }`}
                    >
                      <div className={`w-12 h-12 rounded-full flex items-center justify-center ${
                        achievement.earned ? 'bg-primary/20' : 'bg-muted'
                      }`}>
                        <achievement.icon className={`h-6 w-6 ${achievement.earned ? 'text-primary' : 'text-muted-foreground'}`} />
                      </div>
                      <div>
                        <h4 className="font-medium text-foreground">{achievement.title}</h4>
                        <p className="text-sm text-muted-foreground">{achievement.description}</p>
                      </div>
                      {achievement.earned && (
                        <Badge className="mr-auto bg-primary text-white">مكتسبة</Badge>
                      )}
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="history">
            <Card>
              <CardHeader>
                <CardTitle>سجل القراءة</CardTitle>
                <CardDescription>الكتب التي قرأتها أو تقرأها حالياً</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {readingHistory.map((book, index) => (
                    <div key={index} className="p-4 bg-cream rounded-lg">
                      <div className="flex items-center justify-between mb-2">
                        <div>
                          <h4 className="font-medium text-foreground">{book.title}</h4>
                          <p className="text-sm text-muted-foreground">{book.author}</p>
                        </div>
                        <Badge variant={book.status === 'finished' ? 'default' : 'secondary'}>
                          {book.status === 'finished' ? 'مكتمل' : 'قيد القراءة'}
                        </Badge>
                      </div>
                      <Progress value={book.progress} className="h-2" />
                      <p className="text-xs text-muted-foreground mt-1">{book.progress}% مكتمل</p>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  )
}
