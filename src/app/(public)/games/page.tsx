'use client'

import { useState } from 'react'
import { Navbar } from '@/components/layout/Navbar'
import { Footer } from '@/components/layout/Footer'
import { Card, CardContent } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog'
import { Gamepad2, Users, Star, X, ExternalLink } from 'lucide-react'

export default function GamesPage() {
  const [selectedGame, setSelectedGame] = useState<any>(null)

  const games = [
    {
      id: 1,
      title: 'تحدي الاقتباسات',
      description: 'اختبر معرفتك بالاقتباسات الشهيرة من الكتب العربية والعالمية',
      thumbnail: 'https://images.unsplash.com/photo-1606503153255-59d7ae8e6e00?w=400&h=300&fit=crop',
      players: 234,
      rating: 4.8,
      difficulty: 'متوسط',
      category: 'ثقافة عامة',
      github_pages_url: 'https://example.github.io/quotes-game',
    },
    {
      id: 2,
      title: 'اكتشف الكاتب',
      description: 'هل تستطيع معرفة الكاتب من اقتباس واحد؟ لعبة تفاعلية ممتعة',
      thumbnail: 'https://images.unsplash.com/photo-1512820790803-83ca734da794?w=400&h=300&fit=crop',
      players: 189,
      rating: 4.6,
      difficulty: 'سهل',
      category: 'أدب',
      github_pages_url: 'https://example.github.io/author-game',
    },
    {
      id: 3,
      title: 'سلم المعرفة',
      description: 'أجب عن أسئلة متصاعدة الصعوبة واصعد سلم المعرفة',
      thumbnail: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=300&fit=crop',
      players: 312,
      rating: 4.9,
      difficulty: 'متقدم',
      category: 'ثقافة عامة',
      github_pages_url: 'https://example.github.io/knowledge-ladder',
    },
    {
      id: 4,
      title: 'كلمة ومفتاح',
      description: 'اربط بين الكلمات والمفاهيم في هذه اللعبة الذهنية',
      thumbnail: 'https://images.unsplash.com/photo-1606326608606-aa0b62935f2b?w=400&h=300&fit=crop',
      players: 156,
      rating: 4.5,
      difficulty: 'سهل',
      category: 'ألغاز',
      github_pages_url: 'https://example.github.io/word-key',
    },
    {
      id: 5,
      title: 'رحلة عبر الزمن',
      description: 'أسئلة تاريخية تأخذك في رحلة عبر العصور المختلفة',
      thumbnail: 'https://images.unsplash.com/photo-1461360370896-922624d12a74?w=400&h=300&fit=crop',
      players: 98,
      rating: 4.7,
      difficulty: 'متوسط',
      category: 'تاريخ',
      github_pages_url: 'https://example.github.io/time-travel',
    },
    {
      id: 6,
      title: 'شاعر وكلمة',
      description: 'اكتشف الشاعر من بيت شعر واحد في هذه اللعبة الشعرية',
      thumbnail: 'https://images.unsplash.com/photo-1474366521946-c3d4b507abf2?w=400&h=300&fit=crop',
      players: 178,
      rating: 4.4,
      difficulty: 'متقدم',
      category: 'شعر',
      github_pages_url: 'https://example.github.io/poet-word',
    },
  ]

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-1">
        {/* Hero Section */}
        <section className="py-16 bg-cream islamic-pattern">
          <div className="container mx-auto px-4">
            <div className="max-w-3xl mx-auto text-center">
              <h1 className="hero-title text-primary mb-4">ألعاب ثقافية</h1>
              <p className="text-xl text-muted-foreground">
                ألعاب تفاعلية مبنية على قراءاتنا وكتبنا — تعلم واستمتع!
              </p>
            </div>
          </div>
        </section>

        {/* Games Grid */}
        <section className="py-12 bg-white">
          <div className="container mx-auto px-4">
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {games.map((game) => (
                <Card 
                  key={game.id} 
                  className="overflow-hidden hover:shadow-lg transition-all duration-300 cursor-pointer group"
                  onClick={() => setSelectedGame(game)}
                >
                  <div className="relative aspect-video overflow-hidden">
                    <img 
                      src={game.thumbnail} 
                      alt={game.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                    <div className="absolute bottom-4 right-4 flex items-center gap-2">
                      <Badge className="bg-primary text-white">
                        <Star className="h-3 w-3 ml-1 fill-current" />
                        {game.rating}
                      </Badge>
                    </div>
                  </div>
                  <CardContent className="p-6">
                    <div className="flex items-center justify-between mb-2">
                      <Badge variant="secondary" className="bg-sand/20 text-sand">
                        {game.category}
                      </Badge>
                      <span className="text-xs text-muted-foreground">{game.difficulty}</span>
                    </div>
                    <h3 className="text-lg font-bold text-foreground mb-2">{game.title}</h3>
                    <p className="text-sm text-muted-foreground mb-4">{game.description}</p>
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2 text-sm text-muted-foreground">
                        <Users className="h-4 w-4" />
                        <span>{game.players} لاعب</span>
                      </div>
                      <Button size="sm" className="cta-button bg-primary hover:bg-primary-dark text-white">
                        العب الآن
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Leaderboard Preview */}
        <section className="py-12 bg-cream">
          <div className="container mx-auto px-4">
            <h2 className="text-2xl font-bold text-foreground mb-6">أفضل اللاعبين</h2>
            <div className="grid md:grid-cols-3 gap-4">
              {[
                { rank: 1, name: 'أحمد محمد', score: 2450, avatar: 'أ' },
                { rank: 2, name: 'سارة علي', score: 2180, avatar: 'س' },
                { rank: 3, name: 'محمد حسن', score: 1950, avatar: 'م' },
              ].map((player) => (
                <Card key={player.rank} className={`${
                  player.rank === 1 ? 'border-2 border-gold bg-gold/5' : 
                  player.rank === 2 ? 'border-2 border-gray-300 bg-gray-50' : 
                  'border-2 border-amber-600 bg-amber-50'
                }`}>
                  <CardContent className="p-4 flex items-center gap-4">
                    <div className="text-2xl font-bold text-primary">#{player.rank}</div>
                    <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center">
                      <span className="text-lg font-bold text-primary">{player.avatar}</span>
                    </div>
                    <div className="flex-1">
                      <h3 className="font-medium text-foreground">{player.name}</h3>
                      <p className="text-sm text-muted-foreground">{player.score} نقطة</p>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>
      </main>
      <Footer />

      {/* Game Modal */}
      <Dialog open={!!selectedGame} onOpenChange={() => setSelectedGame(null)}>
        <DialogContent className="max-w-4xl h-[80vh]">
          <DialogHeader>
            <DialogTitle className="flex items-center justify-between">
              {selectedGame?.title}
              <Button variant="ghost" size="icon" onClick={() => setSelectedGame(null)}>
                <X className="h-4 w-4" />
              </Button>
            </DialogTitle>
          </DialogHeader>
          <div className="flex-1 bg-muted rounded-lg overflow-hidden">
            {selectedGame && (
              <iframe 
                src={selectedGame.github_pages_url}
                className="w-full h-full min-h-[60vh]"
                title={selectedGame.title}
              />
            )}
          </div>
        </DialogContent>
      </Dialog>
    </div>
  )
}
