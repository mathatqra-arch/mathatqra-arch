import { Navbar } from '@/components/layout/Navbar'
import { Footer } from '@/components/layout/Footer'
import { Card, CardContent } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Calendar, Clock, MapPin, Users, Filter } from 'lucide-react'

export default function EventsPage() {
  const events = [
    {
      id: 1,
      title: 'ندوة الأدب العربي المعاصر',
      description: 'ندوة حول أبرز الاتجاهات في الأدب العربي المعاصر وأهم الكتّاب الشباب',
      date: '15 فبراير 2025',
      time: '6:00 مساءً',
      location: 'مكتبة السويس العامة',
      attendees: 45,
      status: 'upcoming',
      category: 'ندوة',
    },
    {
      id: 2,
      title: 'ورشة الكتابة الإبداعية',
      description: 'ورشة عملية لتعلم أساسيات الكتابة الإبداعية وتقنيات السرد',
      date: '20 فبراير 2025',
      time: '4:00 مساءً',
      location: 'مركز الشباب',
      attendees: 30,
      status: 'upcoming',
      category: 'ورشة',
    },
    {
      id: 3,
      title: 'مناقشة كتاب "مقدمة ابن خلدون"',
      description: 'جلسة مناقشة لكتاب الشهر - مقدمة ابن خلدون',
      date: '25 فبراير 2025',
      time: '7:00 مساءً',
      location: 'أونلاين',
      attendees: 120,
      status: 'upcoming',
      category: 'قراءة',
    },
    {
      id: 4,
      title: 'ملتقى الشعراء الشباب',
      description: 'أمسية شعرية مع نخبة من الشعراء الشباب بمحافظة السويس',
      date: '1 مارس 2025',
      time: '5:00 مساءً',
      location: 'قصر الثقافة',
      attendees: 80,
      status: 'upcoming',
      category: 'أمسية',
    },
    {
      id: 5,
      title: 'معرض الكتاب المستعمل',
      description: 'فرصة لتبادل وبيع الكتب المستعملة بين أعضاء المجتمع',
      date: '10 مارس 2025',
      time: '10:00 صباحاً',
      location: 'نادي المعلمين',
      attendees: 200,
      status: 'upcoming',
      category: 'معرض',
    },
  ]

  const categories = ['الكل', 'ندوة', 'ورشة', 'قراءة', 'أمسية', 'معرض']

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-1">
        {/* Hero Section */}
        <section className="py-16 bg-cream islamic-pattern">
          <div className="container mx-auto px-4">
            <div className="max-w-3xl mx-auto text-center">
              <h1 className="hero-title text-primary mb-4">الفعاليات</h1>
              <p className="text-xl text-muted-foreground">
                انضم لفعالياتنا الثقافية والأنشطة المجتمعية
              </p>
            </div>
          </div>
        </section>

        {/* Filter Section */}
        <section className="py-6 bg-white border-b">
          <div className="container mx-auto px-4">
            <div className="flex items-center gap-4 overflow-x-auto pb-2">
              <Filter className="h-5 w-5 text-muted-foreground flex-shrink-0" />
              {categories.map((category, index) => (
                <Button
                  key={index}
                  variant={index === 0 ? 'default' : 'outline'}
                  size="sm"
                  className={index === 0 ? 'bg-primary text-white' : 'flex-shrink-0'}
                >
                  {category}
                </Button>
              ))}
            </div>
          </div>
        </section>

        {/* Events Grid */}
        <section className="py-12 bg-white">
          <div className="container mx-auto px-4">
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {events.map((event) => (
                <Card key={event.id} className="border-r-4 border-r-primary hover:shadow-lg transition-all duration-300 flex flex-col">
                  <CardContent className="p-6 flex-1 flex flex-col">
                    <div className="flex items-center justify-between mb-4">
                      <Badge className="bg-primary/10 text-primary hover:bg-primary/20">
                        {event.category}
                      </Badge>
                      <Badge variant="secondary" className="bg-green-100 text-green-700">
                        قادمة
                      </Badge>
                    </div>
                    <h3 className="text-xl font-bold text-foreground mb-2">{event.title}</h3>
                    <p className="text-muted-foreground text-sm mb-4 flex-1">{event.description}</p>
                    
                    <div className="space-y-2 mb-4">
                      <div className="flex items-center gap-2 text-sm text-muted-foreground">
                        <Calendar className="h-4 w-4 text-primary" />
                        <span>{event.date}</span>
                      </div>
                      <div className="flex items-center gap-2 text-sm text-muted-foreground">
                        <Clock className="h-4 w-4 text-primary" />
                        <span>{event.time}</span>
                      </div>
                      <div className="flex items-center gap-2 text-sm text-muted-foreground">
                        <MapPin className="h-4 w-4 text-primary" />
                        <span>{event.location}</span>
                      </div>
                      <div className="flex items-center gap-2 text-sm text-muted-foreground">
                        <Users className="h-4 w-4 text-primary" />
                        <span>{event.attendees} مشارك</span>
                      </div>
                    </div>

                    <Button className="w-full cta-button bg-primary hover:bg-primary-dark text-white">
                      سجل الآن
                    </Button>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Past Events */}
        <section className="py-12 bg-cream">
          <div className="container mx-auto px-4">
            <h2 className="text-2xl font-bold text-foreground mb-6">فعاليات سابقة</h2>
            <div className="grid md:grid-cols-2 gap-4">
              {[
                { title: 'ملتقى القراءة الأول', date: 'يناير 2025', attendees: 150 },
                { title: 'ندوة التراث السويسي', date: 'ديسمبر 2024', attendees: 80 },
                { title: 'ورشة الخط العربي', date: 'نوفمبر 2024', attendees: 35 },
              ].map((event, index) => (
                <Card key={index} className="bg-white/50">
                  <CardContent className="p-4 flex items-center justify-between">
                    <div>
                      <h3 className="font-medium text-foreground">{event.title}</h3>
                      <p className="text-sm text-muted-foreground">{event.date}</p>
                    </div>
                    <Badge variant="secondary">{event.attendees} مشارك</Badge>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  )
}
