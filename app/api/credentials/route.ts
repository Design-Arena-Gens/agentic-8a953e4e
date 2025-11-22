import { NextRequest, NextResponse } from 'next/server'
import { verifyToken, getCredentialsByUserId, initializeDemoData } from '@/lib/auth'

initializeDemoData()

export async function GET(request: NextRequest) {
  try {
    const authHeader = request.headers.get('authorization')
    if (!authHeader || !authHeader.startsWith('Bearer ')) {
      return NextResponse.json(
        { error: 'Unauthorized' },
        { status: 401 }
      )
    }

    const token = authHeader.substring(7)
    const payload = verifyToken(token)

    if (!payload) {
      return NextResponse.json(
        { error: 'Invalid token' },
        { status: 401 }
      )
    }

    const credentials = getCredentialsByUserId(payload.userId)

    return NextResponse.json({
      success: true,
      credentials
    })

  } catch (error) {
    console.error('Credentials fetch error:', error)
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    )
  }
}
