'use client'

import { Button } from '@/components/ui/button'
import Link from 'next/link'
import { ArrowLeft, BookOpen, Users, Calendar, Gamepad2, Trophy, Star } from 'lucide-react'

export function HeroSection() {
  return (
    <section className="relative min-h-[90vh] flex items-center islamic-pattern overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0 bg-gradient-to-br from-cream via-white to-cream opacity-90" />
      
      {/* Watermark */}
      <div className="absolute left-0 top-1/2 -translate-y-1/2 text-primary opacity-[0.03] font-bold select-none pointer-events-none hidden lg:block">
        <span className="text-[20rem] leading-none">اقرأ</span>
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-4xl">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 bg-primary/10 text-primary px-4 py-2 rounded-full mb-6">
            <Star className="h-4 w-4" />
            <span className="text-sm font-medium">منصة ثقافية مجتمعية</span>
          </div>

          {/* Main Title */}
          <h1 className="hero-title text-primary mb-6">
            ماذا قرأت
            <span className="block text-ink mt-2">السويس؟</span>
          </h1>

          {/* Subtitle */}
          <p className="text-xl md:text-2xl text-muted-foreground mb-8 leading-relaxed max-w-2xl">
            منصة ثقافية مجتمعية متكاملة تجمع بين إدارة فريق التطوير من الداخل وتقديم تجربة مجتمعية غنية للزوار الخارجيين
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-wrap gap-4 mb-12">
            <Button 
              size="lg" 
              className="cta-button bg-primary hover:bg-primary-dark text-white text-lg px-8 py-6"
              asChild
            >
              <Link href="/login?register=true">
                انضم إلينا
                <ArrowLeft className="mr-2 h-5 w-5" />
              </Link>
            </Button>
            <Button 
              size="lg" 
              variant="outline" 
              className="text-lg px-8 py-6 border-primary text-primary hover:bg-primary/10"
              asChild
            >
              <Link href="/reading-club">
                نادي القراءة
              </Link>
            </Button>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            <div className="text-center p-4 bg-white/50 backdrop-blur rounded-lg border border-primary/10">
              <div className="text-3xl font-bold text-primary">+500</div>
              <div className="text-muted-foreground text-sm">عضو نشط</div>
            </div>
            <div className="text-center p-4 bg-white/50 backdrop-blur rounded-lg border border-primary/10">
              <div className="text-3xl font-bold text-primary">+50</div>
              <div className="text-muted-foreground text-sm">فعالية سنوياً</div>
            </div>
            <div className="text-center p-4 bg-white/50 backdrop-blur rounded-lg border border-primary/10">
              <div className="text-3xl font-bold text-primary">+200</div>
              <div className="text-muted-foreground text-sm">كتاب مقروء</div>
            </div>
            <div className="text-center p-4 bg-white/50 backdrop-blur rounded-lg border border-primary/10">
              <div className="text-3xl font-bold text-primary">+10</div>
              <div className="text-muted-foreground text-sm">لعبة ثقافية</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
