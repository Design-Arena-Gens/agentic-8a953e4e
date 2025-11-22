import { NextRequest, NextResponse } from 'next/server'
import { createUser, getUserByEmail, hashPassword, initializeDemoData } from '@/lib/auth'

initializeDemoData()

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { email, password, nationalId, firstName, lastName, dateOfBirth, phoneNumber } = body

    // Validate required fields
    if (!email || !password || !nationalId || !firstName || !lastName || !dateOfBirth || !phoneNumber) {
      return NextResponse.json(
        { error: 'All fields are required' },
        { status: 400 }
      )
    }

    // Check if user already exists
    const existingUser = getUserByEmail(email)
    if (existingUser) {
      return NextResponse.json(
        { error: 'User with this email already exists' },
        { status: 409 }
      )
    }

    // Hash password
    const passwordHash = await hashPassword(password)

    // Create user
    const { user, token } = createUser({
      email,
      password: passwordHash,
      nationalId,
      firstName,
      lastName,
      dateOfBirth,
      phoneNumber,
      mfaEnabled: false,
      role: 'citizen'
    })

    return NextResponse.json({
      success: true,
      user,
      token
    }, { status: 201 })

  } catch (error) {
    console.error('Registration error:', error)
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    )
  }
}
