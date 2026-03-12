'use client'

import { Card, CardContent } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Calendar, MapPin, Clock } from 'lucide-react'
import Link from 'next/link'

const events = [
  {
    title: 'ندوة الأدب العربي المعاصر',
    date: '15 فبراير 2025',
    time: '6:00 مساءً',
    location: 'مكتبة السويس العامة',
    status: 'upcoming',
  },
  {
    title: 'ورشة الكتابة الإبداعية',
    date: '20 فبراير 2025',
    time: '4:00 مساءً',
    location: 'مركز الشباب',
    status: 'upcoming',
  },
  {
    title: 'مناقشة كتاب "مقدمة ابن خلدون"',
    date: '25 فبراير 2025',
    time: '7:00 مساءً',
    location: 'أونلاين',
    status: 'upcoming',
  },
]

export function EventsSection() {
  return (
    <section className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between mb-12">
          <div>
            <h2 className="section-title text-primary mb-2">الفعاليات القادمة</h2>
            <p className="text-muted-foreground">انضم لفعالياتنا الثقافية والأنشطة المجتمعية</p>
          </div>
          <Button variant="outline" className="hidden md:flex" asChild>
            <Link href="/events">
              جميع الفعاليات
            </Link>
          </Button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {events.map((event, index) => (
            <Card key={index} className="border-r-4 border-r-primary hover:shadow-lg transition-all duration-300">
              <CardContent className="p-6">
                <div className="inline-flex items-center gap-2 bg-primary/10 text-primary px-3 py-1 rounded-full text-sm mb-4">
                  <Calendar className="h-4 w-4" />
                  <span>قادمة</span>
                </div>
                <h3 className="text-lg font-bold text-foreground mb-4">{event.title}</h3>
                <div className="space-y-2 text-muted-foreground">
                  <div className="flex items-center gap-2">
                    <Calendar className="h-4 w-4 text-primary" />
                    <span>{event.date}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Clock className="h-4 w-4 text-primary" />
                    <span>{event.time}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <MapPin className="h-4 w-4 text-primary" />
                    <span>{event.location}</span>
                  </div>
                </div>
                <Button className="w-full mt-4 bg-primary hover:bg-primary-dark text-white">
                  سجل الآن
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="mt-8 text-center md:hidden">
          <Button variant="outline" asChild>
            <Link href="/events">
              جميع الفعاليات
            </Link>
          </Button>
        </div>
      </div>
    </section>
  )
}
