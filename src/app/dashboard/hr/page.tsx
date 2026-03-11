'use client'

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Progress } from '@/components/ui/progress'
import { Avatar, AvatarFallback } from '@/components/ui/avatar'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { 
  UserCheck,
  TrendingUp,
  Calendar,
  Star,
  AlertTriangle,
  CheckCircle,
  Clock,
  FileText,
} from 'lucide-react'

export default function HRPage() {
  const evaluations = [
    { id: 1, member: 'أحمد محمد', score: 9, period: 'Q4 2024', strengths: ['التزام', 'إبداع'], improvements: ['إدارة الوقت'], status: 'completed' },
    { id: 2, member: 'سارة علي', score: 8.5, period: 'Q4 2024', strengths: ['تواصل', 'تعاون'], improvements: ['المبادرة'], status: 'completed' },
    { id: 3, member: 'محمد حسن', score: 7, period: 'Q4 2024', strengths: ['مهارة فنية'], improvements: ['التواصل', 'الالتزام'], status: 'completed' },
    { id: 4, member: 'فاطمة أحمد', score: 0, period: 'Q4 2024', strengths: [], improvements: [], status: 'pending' },
  ]

  const teamAssignments = [
    { hr: 'أحمد محمد', teams: ['التقنية', 'العلاقات العامة'], members: 8 },
    { hr: 'سارة علي', teams: ['التسويق'], members: 5 },
    { hr: 'محمد حسن', teams: ['الإعلام'], members: 4 },
  ]

  const getScoreColor = (score: number) => {
    if (score >= 8) return 'text-green-600'
    if (score >= 6) return 'text-yellow-600'
    return 'text-red-600'
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-foreground">تقارير الموارد البشرية</h1>
          <p className="text-muted-foreground mt-1">تقييم الأداء وتقارير التطوير</p>
        </div>
        <Button className="cta-button bg-primary hover:bg-primary-dark text-white">
          <FileText className="h-4 w-4 ml-2" />
          تقرير جديد
        </Button>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center">
                <UserCheck className="h-6 w-6 text-primary" />
              </div>
              <div>
                <p className="text-2xl font-bold text-foreground">15</p>
                <p className="text-sm text-muted-foreground">عضو مُقيّم</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center">
                <CheckCircle className="h-6 w-6 text-green-600" />
              </div>
              <div>
                <p className="text-2xl font-bold text-foreground">12</p>
                <p className="text-sm text-muted-foreground">تقييم مكتمل</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 bg-yellow-100 rounded-lg flex items-center justify-center">
                <Clock className="h-6 w-6 text-yellow-600" />
              </div>
              <div>
                <p className="text-2xl font-bold text-foreground">3</p>
                <p className="text-sm text-muted-foreground">في الانتظار</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 bg-gold/20 rounded-lg flex items-center justify-center">
                <TrendingUp className="h-6 w-6 text-gold" />
              </div>
              <div>
                <p className="text-2xl font-bold text-foreground">8.2</p>
                <p className="text-sm text-muted-foreground">متوسط الأداء</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Tabs */}
      <Tabs defaultValue="evaluations">
        <TabsList>
          <TabsTrigger value="evaluations">التقييمات</TabsTrigger>
          <TabsTrigger value="assignments">توزيع الفرق</TabsTrigger>
        </TabsList>

        <TabsContent value="evaluations" className="mt-6">
          <Card>
            <CardHeader>
              <CardTitle>تقييمات Q4 2024</CardTitle>
              <CardDescription>تقييم أداء الأعضاء للربع الأخير</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {evaluations.map((evaluation) => (
                  <div 
                    key={evaluation.id}
                    className="flex items-center justify-between p-4 bg-cream rounded-lg"
                  >
                    <div className="flex items-center gap-4">
                      <Avatar className="h-12 w-12">
                        <AvatarFallback className="bg-primary text-white">
                          {evaluation.member.charAt(0)}
                        </AvatarFallback>
                      </Avatar>
                      <div>
                        <h4 className="font-medium text-foreground">{evaluation.member}</h4>
                        <div className="flex items-center gap-2 mt-1">
                          {evaluation.strengths.map((strength, i) => (
                            <Badge key={i} variant="secondary" className="text-xs bg-green-100 text-green-700">
                              {strength}
                            </Badge>
                          ))}
                        </div>
                      </div>
                    </div>
                    
                    <div className="flex items-center gap-4">
                      {evaluation.status === 'completed' ? (
                        <>
                          <div className="text-center">
                            <p className={`text-2xl font-bold ${getScoreColor(evaluation.score)}`}>
                              {evaluation.score}
                            </p>
                            <p className="text-xs text-muted-foreground">من 10</p>
                          </div>
                          <Badge className="bg-green-100 text-green-700">مكتمل</Badge>
                        </>
                      ) : (
                        <>
                          <div className="text-center">
                            <p className="text-2xl font-bold text-muted-foreground">-</p>
                            <p className="text-xs text-muted-foreground">غير مُقيّم</p>
                          </div>
                          <Badge variant="secondary" className="bg-yellow-100 text-yellow-700">
                            في الانتظار
                          </Badge>
                        </>
                      )}
                      <Button size="sm" variant="outline">
                        عرض
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="assignments" className="mt-6">
          <div className="grid md:grid-cols-3 gap-4">
            {teamAssignments.map((assignment, index) => (
              <Card key={index}>
                <CardHeader>
                  <div className="flex items-center gap-3">
                    <Avatar className="h-10 w-10">
                      <AvatarFallback className="bg-primary text-white">
                        {assignment.hr.charAt(0)}
                      </AvatarFallback>
                    </Avatar>
                    <div>
                      <CardTitle className="text-lg">{assignment.hr}</CardTitle>
                      <CardDescription>مسؤول HR</CardDescription>
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    <div>
                      <p className="text-sm text-muted-foreground mb-2">الفرق المسؤول عنها:</p>
                      <div className="flex flex-wrap gap-2">
                        {assignment.teams.map((team, i) => (
                          <Badge key={i} variant="secondary">{team}</Badge>
                        ))}
                      </div>
                    </div>
                    <div className="flex items-center justify-between pt-2 border-t">
                      <span className="text-sm text-muted-foreground">عدد الأعضاء:</span>
                      <span className="font-bold text-foreground">{assignment.members}</span>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>
      </Tabs>
    </div>
  )
}
