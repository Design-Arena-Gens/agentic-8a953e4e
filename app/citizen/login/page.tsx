'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import { ShieldCheckIcon, FingerPrintIcon, DevicePhoneMobileIcon } from '@heroicons/react/24/outline'

export default function CitizenLogin() {
  const router = useRouter()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [authMethod, setAuthMethod] = useState<'password' | 'biometric' | 'sms'>('password')

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    setError('')

    try {
      const response = await fetch('/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password })
      })

      const data = await response.json()

      if (!response.ok) {
        throw new Error(data.error || 'Login failed')
      }

      localStorage.setItem('token', data.token)
      localStorage.setItem('user', JSON.stringify(data.user))

      router.push('/citizen/dashboard')
    } catch (err: any) {
      setError(err.message || 'An error occurred during login')
    } finally {
      setLoading(false)
    }
  }

  const handleBiometricLogin = () => {
    alert('Biometric authentication would be available in mobile app (Face ID, Touch ID, fingerprint)')
  }

  const handleSMSLogin = () => {
    alert('SMS authentication: A one-time code would be sent to your registered phone number')
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-primary-50 to-primary-100 flex items-center justify-center p-6">
      <div className="w-full max-w-md">
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-primary-600 rounded-full mb-4">
            <ShieldCheckIcon className="h-10 w-10 text-white" />
          </div>
          <h1 className="text-3xl font-bold text-gray-900">Citizen Login</h1>
          <p className="text-gray-600 mt-2">Access your digital identity</p>
        </div>

        <div className="card">
          {/* Authentication Method Selector */}
          <div className="flex space-x-2 mb-6">
            <button
              onClick={() => setAuthMethod('password')}
              className={`flex-1 py-2 px-4 rounded-lg text-sm font-medium transition ${
                authMethod === 'password'
                  ? 'bg-primary-600 text-white'
                  : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
              }`}
            >
              Password
            </button>
            <button
              onClick={() => setAuthMethod('biometric')}
              className={`flex-1 py-2 px-4 rounded-lg text-sm font-medium transition ${
                authMethod === 'biometric'
                  ? 'bg-primary-600 text-white'
                  : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
              }`}
            >
              <FingerPrintIcon className="h-5 w-5 mx-auto" />
            </button>
            <button
              onClick={() => setAuthMethod('sms')}
              className={`flex-1 py-2 px-4 rounded-lg text-sm font-medium transition ${
                authMethod === 'sms'
                  ? 'bg-primary-600 text-white'
                  : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
              }`}
            >
              <DevicePhoneMobileIcon className="h-5 w-5 mx-auto" />
            </button>
          </div>

          {authMethod === 'password' && (
            <form onSubmit={handleLogin} className="space-y-4">
              {error && (
                <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg text-sm">
                  {error}
                </div>
              )}

              <div className="bg-blue-50 border border-blue-200 text-blue-700 px-4 py-3 rounded-lg text-sm">
                <strong>Demo accounts:</strong><br/>
                Admin: admin@digitalid.gov / admin123<br/>
                Citizen: citizen@example.com / citizen123
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Email Address
                </label>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="input-field"
                  placeholder="your.email@example.com"
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Password
                </label>
                <input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="input-field"
                  placeholder="••••••••"
                  required
                />
              </div>

              <div className="flex items-center justify-between text-sm">
                <label className="flex items-center">
                  <input type="checkbox" className="mr-2" />
                  Remember me
                </label>
                <Link href="/citizen/forgot-password" className="text-primary-600 hover:text-primary-700">
                  Forgot password?
                </Link>
              </div>

              <button
                type="submit"
                disabled={loading}
                className="w-full btn-primary disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {loading ? 'Signing in...' : 'Sign In'}
              </button>
            </form>
          )}

          {authMethod === 'biometric' && (
            <div className="text-center py-8">
              <FingerPrintIcon className="h-24 w-24 text-primary-600 mx-auto mb-4" />
              <h3 className="font-semibold mb-2">Biometric Authentication</h3>
              <p className="text-gray-600 text-sm mb-6">
                Use Face ID, Touch ID, or fingerprint to login
              </p>
              <button onClick={handleBiometricLogin} className="btn-primary">
                Authenticate with Biometrics
              </button>
            </div>
          )}

          {authMethod === 'sms' && (
            <div className="text-center py-8">
              <DevicePhoneMobileIcon className="h-24 w-24 text-primary-600 mx-auto mb-4" />
              <h3 className="font-semibold mb-2">SMS Authentication</h3>
              <p className="text-gray-600 text-sm mb-6">
                Receive a one-time code via SMS
              </p>
              <div className="mb-4">
                <input
                  type="tel"
                  className="input-field"
                  placeholder="Phone number"
                />
              </div>
              <button onClick={handleSMSLogin} className="btn-primary">
                Send Code
              </button>
            </div>
          )}

          <div className="mt-6 text-center text-sm">
            <span className="text-gray-600">Don't have an account? </span>
            <Link href="/citizen/register" className="text-primary-600 hover:text-primary-700 font-medium">
              Register now
            </Link>
          </div>
        </div>

        <div className="mt-6 text-center">
          <Link href="/" className="text-gray-600 hover:text-gray-900 text-sm">
            ← Back to home
          </Link>
        </div>
      </div>
    </div>
  )
}
