'use client'

import { Card, CardContent } from '@/components/ui/card'
import { BookOpen, Users, Calendar, Gamepad2, Trophy, MessageSquare } from 'lucide-react'

const features = [
  {
    icon: BookOpen,
    title: 'نادي القراءة',
    description: 'كتاب الشهر، مناقشات، تقييمات، ومكتبتك الشخصية',
    color: 'bg-primary',
  },
  {
    icon: Calendar,
    title: 'الفعاليات',
    description: 'فعاليات ثقافية وندوات وأنشطة مجتمعية متنوعة',
    color: 'bg-sand',
  },
  {
    icon: Gamepad2,
    title: 'ألعاب ثقافية',
    description: 'ألعاب تفاعلية مبنية على كتبنا وقراءاتنا',
    color: 'bg-gold',
  },
  {
    icon: Users,
    title: 'المجتمع',
    description: 'تواصل مع أعضاء المجتمع وشارك أفكارك',
    color: 'bg-primary-dark',
  },
  {
    icon: Trophy,
    title: 'نقاط وإنجازات',
    description: 'اكسب نقاطاً وإنجازات من مشاركتك في الأنشطة',
    color: 'bg-sand',
  },
  {
    icon: MessageSquare,
    title: 'توصيات',
    description: 'شارك توصياتك وصوّت على مقترحات الآخرين',
    color: 'bg-gold',
  },
]

export function FeaturesSection() {
  return (
    <section className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="section-title text-primary mb-4">ماذا نقدم؟</h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            منصتنا توفر مجموعة متكاملة من الخدمات والأنشطة الثقافية
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature, index) => (
            <Card 
              key={index} 
              className="group hover:shadow-lg transition-all duration-300 border-r-4 border-r-primary hover:-translate-y-1"
            >
              <CardContent className="p-6">
                <div className={`w-12 h-12 ${feature.color} rounded-lg flex items-center justify-center mb-4 group-hover:scale-110 transition-transform`}>
                  <feature.icon className="h-6 w-6 text-white" />
                </div>
                <h3 className="text-xl font-bold text-foreground mb-2">{feature.title}</h3>
                <p className="text-muted-foreground">{feature.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
