'use client'

import { Card, CardContent } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Star, BookOpen } from 'lucide-react'
import Link from 'next/link'

const books = [
  {
    title: 'ألف ليلة وليلة',
    author: 'مجهول',
    cover: 'https://images.unsplash.com/photo-1544947950-fa07a98d237f?w=200&h=300&fit=crop',
    rating: 4.8,
  },
  {
    title: 'مقدمة ابن خلدون',
    author: 'ابن خلدون',
    cover: 'https://images.unsplash.com/photo-1512820790803-83ca734da794?w=200&h=300&fit=crop',
    rating: 4.9,
  },
  {
    title: 'رواية الطريق',
    author: 'نجيب محفوظ',
    cover: 'https://images.unsplash.com/photo-1543002588-bfa74002ed7e?w=200&h=300&fit=crop',
    rating: 4.7,
  },
  {
    title: 'الرسالة',
    author: 'الأصفهاني',
    cover: 'https://images.unsplash.com/photo-1476275466078-4007374efbbe?w=200&h=300&fit=crop',
    rating: 4.6,
  },
]

export function BooksSection() {
  return (
    <section className="py-20 bg-cream islamic-pattern">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between mb-12">
          <div>
            <h2 className="section-title text-primary mb-2">كتاب الشهر</h2>
            <p className="text-muted-foreground">انضم لقراءة الكتاب الشهري ومناقشته</p>
          </div>
          <Button variant="outline" className="hidden md:flex" asChild>
            <Link href="/reading-club">
              جميع الكتب
            </Link>
          </Button>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {books.map((book, index) => (
            <Card key={index} className="group overflow-hidden hover:shadow-lg transition-all duration-300">
              <div className="relative aspect-[2/3] overflow-hidden">
                <img 
                  src={book.cover} 
                  alt={book.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end p-4">
                  <Button size="sm" className="w-full bg-primary hover:bg-primary-dark">
                    <BookOpen className="h-4 w-4 ml-2" />
                    قراءة
                  </Button>
                </div>
              </div>
              <CardContent className="p-4">
                <h3 className="font-bold text-foreground truncate">{book.title}</h3>
                <p className="text-sm text-muted-foreground mb-2">{book.author}</p>
                <div className="flex items-center gap-1">
                  <Star className="h-4 w-4 text-gold fill-current" />
                  <span className="text-sm font-medium">{book.rating}</span>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="mt-8 text-center md:hidden">
          <Button variant="outline" asChild>
            <Link href="/reading-club">
              جميع الكتب
            </Link>
          </Button>
        </div>
      </div>
    </section>
  )
}
