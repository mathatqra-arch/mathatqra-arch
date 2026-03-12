import Link from 'next/link'
import { BookOpen, Github, Mail, Phone } from 'lucide-react'

export function Footer() {
  return (
    <footer className="bg-ink text-white mt-auto">
      {/* Decorative border strip */}
      <div className="h-1 bg-gradient-to-l from-primary via-gold to-sand" />
      
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* About */}
          <div className="md:col-span-2">
            <Link href="/" className="flex items-center gap-2 mb-4">
              <BookOpen className="h-8 w-8 text-primary" />
              <span className="text-xl font-bold text-white">ماذا قرأت السويس</span>
            </Link>
            <p className="text-gray-300 mb-4 leading-relaxed">
              منصة ثقافية مجتمعية متكاملة تجمع بين إدارة فريق التطوير من الداخل وتقديم تجربة مجتمعية غنية للزوار الخارجيين
            </p>
            <div className="flex gap-4">
              <a href="#" className="text-gray-300 hover:text-primary transition-colors">
                <Github className="h-5 w-5" />
              </a>
              <a href="#" className="text-gray-300 hover:text-primary transition-colors">
                <Mail className="h-5 w-5" />
              </a>
              <a href="#" className="text-gray-300 hover:text-primary transition-colors">
                <Phone className="h-5 w-5" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-bold mb-4 text-gold">روابط سريعة</h3>
            <ul className="space-y-2">
              <li>
                <Link href="/about" className="text-gray-300 hover:text-primary transition-colors">
                  من نحن
                </Link>
              </li>
              <li>
                <Link href="/events" className="text-gray-300 hover:text-primary transition-colors">
                  الفعاليات
                </Link>
              </li>
              <li>
                <Link href="/games" className="text-gray-300 hover:text-primary transition-colors">
                  ألعاب
                </Link>
              </li>
              <li>
                <Link href="/reading-club" className="text-gray-300 hover:text-primary transition-colors">
                  نادي القراءة
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-lg font-bold mb-4 text-gold">تواصل معنا</h3>
            <ul className="space-y-2 text-gray-300">
              <li>السويس، مصر</li>
              <li>info@mathataqra-suez.org</li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-700 mt-8 pt-8 text-center text-gray-400">
          <p>© {new Date().getFullYear()} ماذا قرأت السويس. جميع الحقوق محفوظة.</p>
        </div>
      </div>
    </footer>
  )
}
