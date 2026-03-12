import { Navbar } from '@/components/layout/Navbar'
import { Footer } from '@/components/layout/Footer'
import { Card, CardContent } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Progress } from '@/components/ui/progress'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { BookOpen, Star, Users, Calendar, MessageSquare, TrendingUp, ArrowLeft } from 'lucide-react'
import Link from 'next/link'

export default function ReadingClubPage() {
  const bookOfMonth = {
    title: 'مقدمة ابن خلدون',
    author: 'ابن خلدون',
    cover: 'https://images.unsplash.com/photo-1512820790803-83ca734da794?w=300&h=400&fit=crop',
    description: 'مقدمة ابن خلدون هي كتاب من تأليف المؤرخ والفيلسوف العربي ابن خلدون، وتعتبر من أهم المؤلفات في التاريخ والاجتماع والاقتصاد.',
    rating: 4.9,
    readers: 156,
    pages: 600,
    category: 'فلسفة وتاريخ',
  }

  const topReaders = [
    { name: 'أحمد محمد', books: 24, avatar: 'أ' },
    { name: 'سارة علي', books: 19, avatar: 'س' },
    { name: 'محمد حسن', books: 16, avatar: 'م' },
    { name: 'فاطمة أحمد', books: 14, avatar: 'ف' },
    { name: 'عمر خالد', books: 12, avatar: 'ع' },
  ]

  const popularBooks = [
    { title: 'ألف ليلة وليلة', author: 'مجهول', rating: 4.8, readers: 89, category: 'أدب' },
    { title: 'رواية الطريق', author: 'نجيب محفوظ', rating: 4.7, readers: 76, category: 'رواية' },
    { title: 'الرسالة', author: 'الأصفهاني', rating: 4.6, readers: 65, category: 'أدب' },
    { title: 'الأيام', author: 'طه حسين', rating: 4.8, readers: 82, category: 'سيرة ذاتية' },
  ]

  const discussions = [
    { title: 'مناقشة الفصل الأول', replies: 23, lastActivity: 'منذ ساعتين' },
    { title: 'رأيكم في مقدمة الكتاب؟', replies: 45, lastActivity: 'منذ 5 ساعات' },
    { title: 'أهم الأفكار المستخلصة', replies: 18, lastActivity: 'منذ يوم' },
  ]

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-1">
        {/* Hero Section */}
        <section className="py-16 bg-cream islamic-pattern">
          <div className="container mx-auto px-4">
            <div className="max-w-3xl mx-auto text-center">
              <h1 className="hero-title text-primary mb-4">نادي القراءة</h1>
              <p className="text-xl text-muted-foreground">
                انضم لمجتمع القراء وشارك في قراءة كتاب الشهر
              </p>
            </div>
          </div>
        </section>

        {/* Book of the Month */}
        <section className="py-12 bg-white">
          <div className="container mx-auto px-4">
            <div className="flex items-center gap-2 mb-6">
              <Calendar className="h-6 w-6 text-primary" />
              <h2 className="text-2xl font-bold text-foreground">كتاب الشهر</h2>
            </div>

            <Card className="border-r-4 border-r-primary overflow-hidden">
              <CardContent className="p-0">
                <div className="grid md:grid-cols-3 gap-0">
                  {/* Book Cover */}
                  <div className="relative aspect-[3/4] md:aspect-auto">
                    <img 
                      src={bookOfMonth.cover}
                      alt={bookOfMonth.title}
                      className="w-full h-full object-cover"
                    />
                    <Badge className="absolute top-4 right-4 bg-gold text-white">
                      كتاب الشهر
                    </Badge>
                  </div>

                  {/* Book Info */}
                  <div className="md:col-span-2 p-6">
                    <Badge variant="secondary" className="mb-2">{bookOfMonth.category}</Badge>
                    <h3 className="text-2xl font-bold text-foreground mb-1">{bookOfMonth.title}</h3>
                    <p className="text-muted-foreground mb-4">{bookOfMonth.author}</p>
                    
                    <p className="text-muted-foreground mb-6">{bookOfMonth.description}</p>

                    <div className="grid grid-cols-3 gap-4 mb-6">
                      <div className="text-center p-3 bg-cream rounded-lg">
                        <div className="flex items-center justify-center gap-1 mb-1">
                          <Star className="h-4 w-4 text-gold fill-current" />
                          <span className="font-bold">{bookOfMonth.rating}</span>
                        </div>
                        <span className="text-xs text-muted-foreground">التقييم</span>
                      </div>
                      <div className="text-center p-3 bg-cream rounded-lg">
                        <div className="font-bold">{bookOfMonth.readers}</div>
                        <span className="text-xs text-muted-foreground">قارئ</span>
                      </div>
                      <div className="text-center p-3 bg-cream rounded-lg">
                        <div className="font-bold">{bookOfMonth.pages}</div>
                        <span className="text-xs text-muted-foreground">صفحة</span>
                      </div>
                    </div>

                    <div className="flex gap-3">
                      <Button className="cta-button bg-primary hover:bg-primary-dark text-white flex-1" asChild>
                        <Link href="/login?register=true">
                          ابدأ القراءة
                          <ArrowLeft className="mr-2 h-4 w-4" />
                        </Link>
                      </Button>
                      <Button variant="outline">
                        <MessageSquare className="h-4 w-4 ml-2" />
                        المناقشات
                      </Button>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </section>

        {/* Tabs Section */}
        <section className="py-12 bg-cream">
          <div className="container mx-auto px-4">
            <Tabs defaultValue="discussions">
              <TabsList className="grid w-full grid-cols-3 mb-6">
                <TabsTrigger value="discussions">المناقشات</TabsTrigger>
                <TabsTrigger value="leaderboard">الأكثر قراءة</TabsTrigger>
                <TabsTrigger value="popular">كتب شائعة</TabsTrigger>
              </TabsList>

              <TabsContent value="discussions">
                <div className="space-y-4">
                  {discussions.map((discussion, index) => (
                    <Card key={index} className="hover:shadow-md transition-shadow cursor-pointer">
                      <CardContent className="p-4 flex items-center justify-between">
                        <div>
                          <h3 className="font-medium text-foreground">{discussion.title}</h3>
                          <p className="text-sm text-muted-foreground">{discussion.lastActivity}</p>
                        </div>
                        <Badge variant="secondary">
                          <MessageSquare className="h-3 w-3 ml-1" />
                          {discussion.replies} رد
                        </Badge>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </TabsContent>

              <TabsContent value="leaderboard">
                <div className="grid md:grid-cols-2 gap-4">
                  {topReaders.map((reader, index) => (
                    <Card key={index} className={`${index === 0 ? 'border-2 border-gold bg-gold/5' : ''}`}>
                      <CardContent className="p-4 flex items-center gap-4">
                        <div className="text-2xl font-bold text-primary w-8">#{index + 1}</div>
                        <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center">
                          <span className="text-lg font-bold text-primary">{reader.avatar}</span>
                        </div>
                        <div className="flex-1">
                          <h3 className="font-medium text-foreground">{reader.name}</h3>
                          <p className="text-sm text-muted-foreground">{reader.books} كتاب</p>
                        </div>
                        {index === 0 && <Badge className="bg-gold text-white">قارئ الشهر</Badge>}
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </TabsContent>

              <TabsContent value="popular">
                <div className="grid md:grid-cols-2 gap-4">
                  {popularBooks.map((book, index) => (
                    <Card key={index} className="hover:shadow-md transition-shadow">
                      <CardContent className="p-4">
                        <div className="flex items-start justify-between mb-2">
                          <div>
                            <h3 className="font-medium text-foreground">{book.title}</h3>
                            <p className="text-sm text-muted-foreground">{book.author}</p>
                          </div>
                          <Badge variant="secondary">{book.category}</Badge>
                        </div>
                        <div className="flex items-center gap-4 text-sm text-muted-foreground">
                          <div className="flex items-center gap-1">
                            <Star className="h-4 w-4 text-gold fill-current" />
                            {book.rating}
                          </div>
                          <div className="flex items-center gap-1">
                            <Users className="h-4 w-4" />
                            {book.readers} قارئ
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </TabsContent>
            </Tabs>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-16 bg-primary">
          <div className="container mx-auto px-4 text-center">
            <h2 className="text-2xl font-bold text-white mb-4">أنشئ مكتبتك الشخصية</h2>
            <p className="text-white/80 mb-6 max-w-xl mx-auto">
              سجل الآن لتتبع قراءاتك وتقييماتك والانضمام للمناقشات
            </p>
            <Button 
              size="lg" 
              className="cta-button bg-white text-primary hover:bg-cream"
              asChild
            >
              <Link href="/login?register=true">
                انضم للنادي
                <ArrowLeft className="mr-2 h-4 w-4" />
              </Link>
            </Button>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  )
}
