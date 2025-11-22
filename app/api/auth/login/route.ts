import { NextRequest, NextResponse } from 'next/server'
import { getUserByEmail, verifyPassword, generateToken, logAudit, initializeDemoData } from '@/lib/auth'

initializeDemoData()

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { email, password } = body

    if (!email || !password) {
      return NextResponse.json(
        { error: 'Email and password are required' },
        { status: 400 }
      )
    }

    const user = getUserByEmail(email)

    if (!user) {
      logAudit({
        userId: 'unknown',
        action: 'login_failed',
        resource: 'auth',
        ipAddress: request.headers.get('x-forwarded-for') || '0.0.0.0',
        userAgent: request.headers.get('user-agent') || 'unknown',
        status: 'failure',
        metadata: { email, reason: 'user_not_found' }
      })

      return NextResponse.json(
        { error: 'Invalid credentials' },
        { status: 401 }
      )
    }

    const isPasswordValid = await verifyPassword(password, user.passwordHash)

    if (!isPasswordValid) {
      logAudit({
        userId: user.id,
        action: 'login_failed',
        resource: 'auth',
        ipAddress: request.headers.get('x-forwarded-for') || '0.0.0.0',
        userAgent: request.headers.get('user-agent') || 'unknown',
        status: 'failure',
        metadata: { reason: 'invalid_password' }
      })

      return NextResponse.json(
        { error: 'Invalid credentials' },
        { status: 401 }
      )
    }

    const token = generateToken(user.id, user.role)

    logAudit({
      userId: user.id,
      action: 'login_success',
      resource: 'auth',
      ipAddress: request.headers.get('x-forwarded-for') || '0.0.0.0',
      userAgent: request.headers.get('user-agent') || 'unknown',
      status: 'success'
    })

    const { passwordHash, ...userWithoutPassword } = user

    return NextResponse.json({
      success: true,
      user: userWithoutPassword,
      token
    })

  } catch (error) {
    console.error('Login error:', error)
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    )
  }
}
