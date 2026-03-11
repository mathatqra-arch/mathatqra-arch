'use client'

import { Button } from '@/components/ui/button'
import Link from 'next/link'
import { ArrowLeft } from 'lucide-react'

export function CTASection() {
  return (
    <section className="py-20 bg-primary relative overflow-hidden">
      {/* Islamic pattern overlay */}
      <div className="absolute inset-0 opacity-5">
        <svg width="100%" height="100%">
          <pattern id="islamic-pattern" x="0" y="0" width="60" height="60" patternUnits="userSpaceOnUse">
            <path d="M30 0L60 30L30 60L0 30z" fill="white" fillOpacity="0.5" />
          </pattern>
          <rect width="100%" height="100%" fill="url(#islamic-pattern)" />
        </svg>
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-3xl mx-auto text-center text-white">
          <h2 className="text-3xl md:text-5xl font-bold mb-6">
            انضم لمجتمعنا الثقافي
          </h2>
          <p className="text-xl text-white/80 mb-8 leading-relaxed">
            كن جزءاً من مجتمع القراءة والمعرفة. سجل الآن وابدأ رحلتك معنا
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Button 
              size="lg" 
              className="cta-button bg-white text-primary hover:bg-cream text-lg px-8 py-6"
              asChild
            >
              <Link href="/login?register=true">
                سجل الآن مجاناً
                <ArrowLeft className="mr-2 h-5 w-5" />
              </Link>
            </Button>
            <Button 
              size="lg" 
              variant="outline" 
              className="text-lg px-8 py-6 border-white text-white hover:bg-white/10"
              asChild
            >
              <Link href="/about">
                تعرف علينا أكثر
              </Link>
            </Button>
          </div>
        </div>
      </div>
    </section>
  )
}
