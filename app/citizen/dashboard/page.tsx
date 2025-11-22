'use client'

import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import { ShieldCheckIcon, IdentificationIcon, DocumentTextIcon, ClockIcon, ChartBarIcon, ArrowRightOnRectangleIcon, Cog6ToothIcon, BellIcon, QrCodeIcon } from '@heroicons/react/24/outline'
import QRCode from 'qrcode'

interface User {
  id: string
  email: string
  firstName: string
  lastName: string
  verificationStatus: string
  role: string
}

interface Credential {
  id: string
  type: string
  issuer: string
  documentNumber: string
  status: string
  expiryDate?: string
}

export default function CitizenDashboard() {
  const router = useRouter()
  const [user, setUser] = useState<User | null>(null)
  const [credentials, setCredentials] = useState<Credential[]>([])
  const [qrCode, setQrCode] = useState('')
  const [showQR, setShowQR] = useState(false)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const token = localStorage.getItem('token')
    const userData = localStorage.getItem('user')

    if (!token || !userData) {
      router.push('/citizen/login')
      return
    }

    const parsedUser = JSON.parse(userData)
    setUser(parsedUser)

    // Fetch credentials
    fetch('/api/credentials', {
      headers: { 'Authorization': `Bearer ${token}` }
    })
      .then(res => res.json())
      .then(data => {
        if (data.credentials) {
          setCredentials(data.credentials)
        }
      })
      .catch(console.error)
      .finally(() => setLoading(false))

    // Generate QR code
    const qrData = JSON.stringify({ userId: parsedUser.id, timestamp: Date.now() })
    QRCode.toDataURL(qrData, { width: 300 })
      .then(setQrCode)
      .catch(console.error)
  }, [router])

  const handleLogout = () => {
    localStorage.removeItem('token')
    localStorage.removeItem('user')
    router.push('/')
  }

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600 mx-auto"></div>
          <p className="mt-4 text-gray-600">Loading dashboard...</p>
        </div>
      </div>
    )
  }

  if (!user) return null

  const getCredentialIcon = (type: string) => {
    switch (type) {
      case 'identity_card':
        return <IdentificationIcon className="h-6 w-6" />
      case 'drivers_license':
        return <DocumentTextIcon className="h-6 w-6" />
      default:
        return <DocumentTextIcon className="h-6 w-6" />
    }
  }

  const getCredentialLabel = (type: string) => {
    return type.split('_').map(w => w.charAt(0).toUpperCase() + w.slice(1)).join(' ')
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'active':
        return 'text-green-600 bg-green-100'
      case 'expired':
        return 'text-red-600 bg-red-100'
      case 'pending':
        return 'text-yellow-600 bg-yellow-100'
      default:
        return 'text-gray-600 bg-gray-100'
    }
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white border-b border-gray-200">
        <div className="container mx-auto px-6 py-4">
          <div className="flex justify-between items-center">
            <div className="flex items-center space-x-3">
              <ShieldCheckIcon className="h-8 w-8 text-primary-600" />
              <div>
                <h1 className="text-xl font-bold">Digital Identity Platform</h1>
                <p className="text-sm text-gray-600">Citizen Portal</p>
              </div>
            </div>
            <div className="flex items-center space-x-4">
              <button className="p-2 hover:bg-gray-100 rounded-lg transition">
                <BellIcon className="h-6 w-6 text-gray-600" />
              </button>
              <button className="p-2 hover:bg-gray-100 rounded-lg transition">
                <Cog6ToothIcon className="h-6 w-6 text-gray-600" />
              </button>
              <button
                onClick={handleLogout}
                className="flex items-center space-x-2 text-gray-700 hover:text-red-600 transition"
              >
                <ArrowRightOnRectangleIcon className="h-6 w-6" />
                <span className="text-sm font-medium">Logout</span>
              </button>
            </div>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-6 py-8">
        {/* Welcome Section */}
        <div className="mb-8">
          <h2 className="text-3xl font-bold text-gray-900">
            Welcome back, {user.firstName}!
          </h2>
          <p className="text-gray-600 mt-1">Manage your digital identity and credentials</p>
        </div>

        {/* Status Alert */}
        {user.verificationStatus !== 'verified' && (
          <div className="mb-6 bg-yellow-50 border border-yellow-200 rounded-lg p-4 flex items-start space-x-3">
            <ClockIcon className="h-6 w-6 text-yellow-600 flex-shrink-0 mt-0.5" />
            <div>
              <h3 className="font-semibold text-yellow-900">Identity Verification Pending</h3>
              <p className="text-sm text-yellow-700 mt-1">
                Your identity is currently under review. This typically takes 1-2 business days.
              </p>
            </div>
          </div>
        )}

        {/* Stats Grid */}
        <div className="grid md:grid-cols-4 gap-6 mb-8">
          <div className="card">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">Status</p>
                <p className="text-2xl font-bold text-gray-900 mt-1">
                  {user.verificationStatus === 'verified' ? 'Verified' : 'Pending'}
                </p>
              </div>
              <ShieldCheckIcon className={`h-12 w-12 ${user.verificationStatus === 'verified' ? 'text-green-500' : 'text-yellow-500'}`} />
            </div>
          </div>

          <div className="card">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">Credentials</p>
                <p className="text-2xl font-bold text-gray-900 mt-1">{credentials.length}</p>
              </div>
              <IdentificationIcon className="h-12 w-12 text-primary-500" />
            </div>
          </div>

          <div className="card">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">Services Used</p>
                <p className="text-2xl font-bold text-gray-900 mt-1">5</p>
              </div>
              <ChartBarIcon className="h-12 w-12 text-blue-500" />
            </div>
          </div>

          <div className="card">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">Last Activity</p>
                <p className="text-2xl font-bold text-gray-900 mt-1">Today</p>
              </div>
              <ClockIcon className="h-12 w-12 text-purple-500" />
            </div>
          </div>
        </div>

        <div className="grid lg:grid-cols-3 gap-6">
          {/* Credentials */}
          <div className="lg:col-span-2 space-y-6">
            <div className="card">
              <div className="flex justify-between items-center mb-6">
                <h3 className="text-xl font-bold">My Credentials</h3>
                <button className="text-primary-600 hover:text-primary-700 text-sm font-medium">
                  + Add Credential
                </button>
              </div>

              {credentials.length === 0 ? (
                <div className="text-center py-12 text-gray-500">
                  <IdentificationIcon className="h-16 w-16 mx-auto mb-4 text-gray-300" />
                  <p>No credentials yet</p>
                  <p className="text-sm mt-2">Add your first credential to get started</p>
                </div>
              ) : (
                <div className="space-y-4">
                  {credentials.map((cred) => (
                    <div key={cred.id} className="border border-gray-200 rounded-lg p-4 hover:border-primary-300 transition">
                      <div className="flex items-start justify-between">
                        <div className="flex items-start space-x-3">
                          <div className="bg-primary-100 p-3 rounded-lg text-primary-600">
                            {getCredentialIcon(cred.type)}
                          </div>
                          <div>
                            <h4 className="font-semibold">{getCredentialLabel(cred.type)}</h4>
                            <p className="text-sm text-gray-600">Issued by {cred.issuer}</p>
                            <p className="text-sm text-gray-500 mt-1">
                              Document: {cred.documentNumber}
                            </p>
                            {cred.expiryDate && (
                              <p className="text-sm text-gray-500">
                                Expires: {new Date(cred.expiryDate).toLocaleDateString()}
                              </p>
                            )}
                          </div>
                        </div>
                        <span className={`px-3 py-1 rounded-full text-xs font-medium ${getStatusColor(cred.status)}`}>
                          {cred.status}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Recent Activity */}
            <div className="card">
              <h3 className="text-xl font-bold mb-6">Recent Activity</h3>
              <div className="space-y-4">
                <div className="flex items-start space-x-3 pb-4 border-b border-gray-100">
                  <ClockIcon className="h-5 w-5 text-gray-400 mt-0.5" />
                  <div className="flex-1">
                    <p className="text-sm font-medium">Login successful</p>
                    <p className="text-xs text-gray-500">Just now</p>
                  </div>
                </div>
                <div className="flex items-start space-x-3 pb-4 border-b border-gray-100">
                  <DocumentTextIcon className="h-5 w-5 text-gray-400 mt-0.5" />
                  <div className="flex-1">
                    <p className="text-sm font-medium">Credential accessed by Tax Authority</p>
                    <p className="text-xs text-gray-500">2 hours ago</p>
                  </div>
                </div>
                <div className="flex items-start space-x-3">
                  <ShieldCheckIcon className="h-5 w-5 text-gray-400 mt-0.5" />
                  <div className="flex-1">
                    <p className="text-sm font-medium">Profile updated</p>
                    <p className="text-xs text-gray-500">Yesterday</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Quick Actions */}
          <div className="space-y-6">
            <div className="card">
              <h3 className="text-xl font-bold mb-6">Quick Actions</h3>
              <div className="space-y-3">
                <button
                  onClick={() => setShowQR(!showQR)}
                  className="w-full btn-primary flex items-center justify-center space-x-2"
                >
                  <QrCodeIcon className="h-5 w-5" />
                  <span>Show QR Code</span>
                </button>
                <button className="w-full btn-secondary">
                  Share Credentials
                </button>
                <button className="w-full btn-secondary">
                  Verify Identity
                </button>
                <button className="w-full btn-secondary">
                  View Access Log
                </button>
              </div>
            </div>

            {showQR && qrCode && (
              <div className="card text-center">
                <h3 className="font-bold mb-4">Your Identity QR Code</h3>
                <img src={qrCode} alt="QR Code" className="mx-auto mb-4" />
                <p className="text-sm text-gray-600">
                  Scan this code to verify your identity at service centers
                </p>
              </div>
            )}

            {/* Profile Card */}
            <div className="card">
              <h3 className="text-xl font-bold mb-4">Profile</h3>
              <div className="space-y-3 text-sm">
                <div>
                  <p className="text-gray-600">Name</p>
                  <p className="font-medium">{user.firstName} {user.lastName}</p>
                </div>
                <div>
                  <p className="text-gray-600">Email</p>
                  <p className="font-medium">{user.email}</p>
                </div>
                <div>
                  <p className="text-gray-600">Role</p>
                  <p className="font-medium capitalize">{user.role}</p>
                </div>
                <button className="w-full btn-secondary mt-4">
                  Edit Profile
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
