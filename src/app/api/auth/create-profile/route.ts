import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/db'

export async function POST(request: NextRequest) {
  try {
    const { id, name, email } = await request.json()

    if (!id || !name || !email) {
      return NextResponse.json(
        { error: 'Missing required fields' },
        { status: 400 }
      )
    }

    // Check if user already exists
    const existingUser = await prisma.user.findUnique({
      where: { id },
    })

    if (existingUser) {
      return NextResponse.json({ user: existingUser })
    }

    // Create new user with member role
    const user = await prisma.user.create({
      data: {
        id,
        name,
        email,
        role: 'member',
        engagement_score: 0,
        points: 0,
      },
    })

    return NextResponse.json({ user })
  } catch (error: any) {
    console.error('Error creating user profile:', error)
    return NextResponse.json(
      { error: error.message || 'Internal server error' },
      { status: 500 }
    )
  }
}
