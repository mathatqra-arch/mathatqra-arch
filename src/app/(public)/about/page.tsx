import { Navbar } from '@/components/layout/Navbar'
import { Footer } from '@/components/layout/Footer'
import { Card, CardContent } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Users, Target, Heart, Award, BookOpen, Calendar, ArrowLeft } from 'lucide-react'
import Link from 'next/link'

export default function AboutPage() {
  const teamMembers = [
    { name: 'أحمد محمد', role: 'قائد الفريق', specialization: 'تقني' },
    { name: 'سارة أحمد', role: 'قسم الموارد البشرية', specialization: 'HR' },
    { name: 'محمد علي', role: 'مدير العلاقات', specialization: 'PR' },
    { name: 'فاطمة حسن', role: 'مدير الإعلام', specialization: 'إعلام' },
    { name: 'عمر خالد', role: 'مدير التسويق', specialization: 'تسويق' },
  ]

  const values = [
    { icon: BookOpen, title: 'القراءة', description: 'نؤمن بقوة القراءة في بناء العقول والمجتمعات' },
    { icon: Users, title: 'المجتمع', description: 'نبني مجتمعاً متماسكاً من القراء والمثقفين' },
    { icon: Heart, title: 'الشغف', description: 'ننشر الشغف بالمعرفة والتعلم المستمر' },
    { icon: Award, title: 'التميز', description: 'نسعى للتميز في كل ما نقدمه للمجتمع' },
  ]

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-1">
        {/* Hero Section */}
        <section className="py-20 bg-cream islamic-pattern">
          <div className="container mx-auto px-4">
            <div className="max-w-3xl mx-auto text-center">
              <h1 className="hero-title text-primary mb-6">من نحن</h1>
              <p className="text-xl text-muted-foreground leading-relaxed">
                ماذا قرأت السويس — منصة ثقافية مجتمعية متكاملة تجمع بين إدارة فريق التطوير من الداخل وتقديم تجربة مجتمعية غنية للزوار الخارجيين
              </p>
            </div>
          </div>
        </section>

        {/* Mission Section */}
        <section className="py-20 bg-white">
          <div className="container mx-auto px-4">
            <div className="grid md:grid-cols-2 gap-12 items-center">
              <div>
                <h2 className="section-title text-primary mb-6">رسالتنا</h2>
                <p className="text-muted-foreground leading-relaxed mb-6">
                  نسعى لبناء مجتمع ثقافي متكامل يجمع بين التنمية الداخلية للفريق والتأثير الإيجابي في المجتمع الخارجي من خلال القراءة والأنشطة الثقافية المتنوعة.
                </p>
                <p className="text-muted-foreground leading-relaxed">
                  نؤمن بأن القراءة هي مفتاح التغيير والتطوير، ونعمل على نشر ثقافة القراءة بين جميع أفراد المجتمع من خلال فعالياتنا ومبادراتنا المختلفة.
                </p>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="bg-cream p-6 rounded-lg text-center">
                  <div className="text-4xl font-bold text-primary mb-2">+500</div>
                  <div className="text-muted-foreground">عضو نشط</div>
                </div>
                <div className="bg-cream p-6 rounded-lg text-center">
                  <div className="text-4xl font-bold text-primary mb-2">+50</div>
                  <div className="text-muted-foreground">فعالية سنوياً</div>
                </div>
                <div className="bg-cream p-6 rounded-lg text-center">
                  <div className="text-4xl font-bold text-primary mb-2">+200</div>
                  <div className="text-muted-foreground">كتاب مقروء</div>
                </div>
                <div className="bg-cream p-6 rounded-lg text-center">
                  <div className="text-4xl font-bold text-primary mb-2">3</div>
                  <div className="text-muted-foreground">سنوات من العطاء</div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Values Section */}
        <section className="py-20 bg-cream">
          <div className="container mx-auto px-4">
            <h2 className="section-title text-primary text-center mb-12">قيمنا</h2>
            <div className="grid md:grid-cols-4 gap-6">
              {values.map((value, index) => (
                <Card key={index} className="text-center border-r-4 border-r-primary hover:shadow-lg transition-shadow">
                  <CardContent className="p-6">
                    <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                      <value.icon className="h-8 w-8 text-primary" />
                    </div>
                    <h3 className="text-lg font-bold text-foreground mb-2">{value.title}</h3>
                    <p className="text-muted-foreground text-sm">{value.description}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Team Section */}
        <section className="py-20 bg-white">
          <div className="container mx-auto px-4">
            <h2 className="section-title text-primary text-center mb-4">فريقنا</h2>
            <p className="text-muted-foreground text-center mb-12 max-w-2xl mx-auto">
              فريق متكامل من المتطوعين المتخصصين في مختلف المجالات
            </p>
            <div className="grid md:grid-cols-5 gap-6">
              {teamMembers.map((member, index) => (
                <Card key={index} className="text-center hover:shadow-lg transition-shadow">
                  <CardContent className="p-6">
                    <div className="w-20 h-20 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                      <span className="text-2xl font-bold text-primary">
                        {member.name.charAt(0)}
                      </span>
                    </div>
                    <h3 className="font-bold text-foreground">{member.name}</h3>
                    <p className="text-sm text-muted-foreground">{member.role}</p>
                    <span className="inline-block mt-2 text-xs bg-sand/20 text-sand px-3 py-1 rounded-full">
                      {member.specialization}
                    </span>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-20 bg-primary">
          <div className="container mx-auto px-4 text-center">
            <h2 className="text-3xl font-bold text-white mb-6">انضم لفريقنا</h2>
            <p className="text-white/80 mb-8 max-w-2xl mx-auto">
              هل أنت شغوف بالقراءة والثقافة؟ انضم لفريقنا وكن جزءاً من التغيير
            </p>
            <Button 
              size="lg" 
              className="cta-button bg-white text-primary hover:bg-cream"
              asChild
            >
              <Link href="/login?register=true">
                انضم الآن
                <ArrowLeft className="mr-2 h-5 w-5" />
              </Link>
            </Button>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  )
}
