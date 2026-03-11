import { createClient } from '@/lib/supabase/server'
import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/db'

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url)
  const code = searchParams.get('code')
  const redirect = searchParams.get('redirect') || '/'

  if (code) {
    const supabase = await createClient()
    
    const { data, error } = await supabase.auth.exchangeCodeForSession(code)
    
    if (error) {
      console.error('Error exchanging code for session:', error)
      return NextResponse.redirect(new URL('/login?error=auth_error', request.url))
    }

    // Create user profile if it's a new user
    if (data.user) {
      const existingUser = await prisma.user.findUnique({
        where: { id: data.user.id },
      })

      if (!existingUser) {
        const name = data.user.user_metadata?.name || 
                    data.user.user_metadata?.full_name ||
                    data.user.email?.split('@')[0] || 'User'

        await prisma.user.create({
          data: {
            id: data.user.id,
            name,
            email: data.user.email!,
            role: 'member',
            engagement_score: 0,
            points: 0,
          },
        })
      }
    }
  }

  return NextResponse.redirect(new URL(redirect, request.url))
}
