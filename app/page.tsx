'use client'

import { useState } from 'react'
import { FingerPrintIcon, DevicePhoneMobileIcon, ComputerDesktopIcon, GlobeAltIcon, ShieldCheckIcon, UserGroupIcon, DocumentCheckIcon, KeyIcon } from '@heroicons/react/24/outline'
import Link from 'next/link'

export default function Home() {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <header className="bg-gradient-to-br from-primary-600 via-primary-700 to-primary-900 text-white">
        <nav className="container mx-auto px-6 py-4">
          <div className="flex justify-between items-center">
            <div className="flex items-center space-x-2">
              <ShieldCheckIcon className="h-8 w-8" />
              <span className="text-xl font-bold">Digital ID Platform</span>
            </div>
            <div className="space-x-4">
              <Link href="/citizen" className="hover:text-primary-200 transition">Citizen Portal</Link>
              <Link href="/admin" className="hover:text-primary-200 transition">Admin</Link>
              <Link href="/service" className="hover:text-primary-200 transition">Service Provider</Link>
            </div>
          </div>
        </nav>

        <div className="container mx-auto px-6 py-20">
          <div className="max-w-4xl">
            <h1 className="text-5xl font-bold mb-6">
              Your Digital Identity, Secure & Unified
            </h1>
            <p className="text-xl text-primary-100 mb-8">
              One secure platform for all your digital identity needs. Access government services,
              verify credentials, and manage your digital presence with military-grade security.
            </p>
            <div className="flex space-x-4">
              <Link href="/citizen/register" className="bg-white text-primary-700 px-8 py-3 rounded-lg font-semibold hover:bg-primary-50 transition">
                Register Now
              </Link>
              <Link href="/citizen/login" className="bg-primary-800 text-white px-8 py-3 rounded-lg font-semibold hover:bg-primary-900 transition border border-primary-600">
                Citizen Login
              </Link>
            </div>
          </div>
        </div>
      </header>

      {/* Features Section */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-6">
          <h2 className="text-3xl font-bold text-center mb-12">Multi-Platform Access</h2>
          <div className="grid md:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="bg-primary-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <DevicePhoneMobileIcon className="h-8 w-8 text-primary-600" />
              </div>
              <h3 className="font-semibold mb-2">Mobile App</h3>
              <p className="text-gray-600 text-sm">iOS & Android with biometric authentication</p>
            </div>
            <div className="text-center">
              <div className="bg-primary-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <GlobeAltIcon className="h-8 w-8 text-primary-600" />
              </div>
              <h3 className="font-semibold mb-2">Web Portal</h3>
              <p className="text-gray-600 text-sm">Access from any browser with MFA support</p>
            </div>
            <div className="text-center">
              <div className="bg-primary-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <ComputerDesktopIcon className="h-8 w-8 text-primary-600" />
              </div>
              <h3 className="font-semibold mb-2">Desktop App</h3>
              <p className="text-gray-600 text-sm">Native apps for Windows, macOS & Linux</p>
            </div>
            <div className="text-center">
              <div className="bg-primary-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <FingerPrintIcon className="h-8 w-8 text-primary-600" />
              </div>
              <h3 className="font-semibold mb-2">Kiosk Mode</h3>
              <p className="text-gray-600 text-sm">Self-service stations at service centers</p>
            </div>
          </div>
        </div>
      </section>

      {/* Architecture Overview */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-6">
          <h2 className="text-3xl font-bold text-center mb-4">Secure Architecture</h2>
          <p className="text-center text-gray-600 mb-12 max-w-2xl mx-auto">
            Built with zero-trust security principles, end-to-end encryption, and distributed architecture
          </p>

          <div className="max-w-5xl mx-auto">
            <div className="grid md:grid-cols-3 gap-8">
              {/* Client Layer */}
              <div className="card">
                <h3 className="font-bold text-lg mb-4 flex items-center">
                  <UserGroupIcon className="h-6 w-6 mr-2 text-primary-600" />
                  Client Layer
                </h3>
                <ul className="space-y-2 text-sm text-gray-600">
                  <li>• Flutter cross-platform apps</li>
                  <li>• Biometric authentication</li>
                  <li>• Offline capability</li>
                  <li>• QR code scanning</li>
                  <li>• Push notifications</li>
                </ul>
              </div>

              {/* Platform Layer */}
              <div className="card border-2 border-primary-200">
                <h3 className="font-bold text-lg mb-4 flex items-center">
                  <ShieldCheckIcon className="h-6 w-6 mr-2 text-primary-600" />
                  Platform Core
                </h3>
                <ul className="space-y-2 text-sm text-gray-600">
                  <li>• Identity verification</li>
                  <li>• Credential management</li>
                  <li>• OAuth 2.0 / OpenID</li>
                  <li>• Blockchain anchoring</li>
                  <li>• Audit logging</li>
                </ul>
              </div>

              {/* Service Layer */}
              <div className="card">
                <h3 className="font-bold text-lg mb-4 flex items-center">
                  <DocumentCheckIcon className="h-6 w-6 mr-2 text-primary-600" />
                  Service Layer
                </h3>
                <ul className="space-y-2 text-sm text-gray-600">
                  <li>• Government services</li>
                  <li>• Healthcare systems</li>
                  <li>• Financial services</li>
                  <li>• Education portals</li>
                  <li>• Third-party APIs</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Benefits */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-6">
          <h2 className="text-3xl font-bold text-center mb-12">Why Choose Our Platform?</h2>
          <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            <div className="flex space-x-4">
              <ShieldCheckIcon className="h-12 w-12 text-primary-600 flex-shrink-0" />
              <div>
                <h3 className="font-semibold mb-2">Military-Grade Security</h3>
                <p className="text-gray-600 text-sm">End-to-end encryption, zero-knowledge architecture, and regular security audits</p>
              </div>
            </div>
            <div className="flex space-x-4">
              <KeyIcon className="h-12 w-12 text-primary-600 flex-shrink-0" />
              <div>
                <h3 className="font-semibold mb-2">You Own Your Data</h3>
                <p className="text-gray-600 text-sm">Complete control over what you share, when, and with whom</p>
              </div>
            </div>
            <div className="flex space-x-4">
              <FingerPrintIcon className="h-12 w-12 text-primary-600 flex-shrink-0" />
              <div>
                <h3 className="font-semibold mb-2">Biometric Authentication</h3>
                <p className="text-gray-600 text-sm">Face ID, fingerprint, and multi-factor authentication for maximum security</p>
              </div>
            </div>
            <div className="flex space-x-4">
              <GlobeAltIcon className="h-12 w-12 text-primary-600 flex-shrink-0" />
              <div>
                <h3 className="font-semibold mb-2">Universal Access</h3>
                <p className="text-gray-600 text-sm">One identity works across all government and partner services</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-br from-primary-600 to-primary-800 text-white">
        <div className="container mx-auto px-6 text-center">
          <h2 className="text-3xl font-bold mb-4">Ready to Get Started?</h2>
          <p className="text-xl text-primary-100 mb-8 max-w-2xl mx-auto">
            Join millions of citizens using secure digital identity
          </p>
          <Link href="/citizen/register" className="bg-white text-primary-700 px-8 py-3 rounded-lg font-semibold hover:bg-primary-50 transition inline-block">
            Create Your Digital Identity
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-gray-300 py-12">
        <div className="container mx-auto px-6">
          <div className="grid md:grid-cols-4 gap-8">
            <div>
              <div className="flex items-center space-x-2 mb-4">
                <ShieldCheckIcon className="h-6 w-6" />
                <span className="font-bold">Digital ID Platform</span>
              </div>
              <p className="text-sm text-gray-400">Secure digital identity for everyone</p>
            </div>
            <div>
              <h4 className="font-semibold mb-4">For Citizens</h4>
              <ul className="space-y-2 text-sm">
                <li><Link href="/citizen/register" className="hover:text-white">Register</Link></li>
                <li><Link href="/citizen/login" className="hover:text-white">Login</Link></li>
                <li><Link href="/citizen/dashboard" className="hover:text-white">Dashboard</Link></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4">For Services</h4>
              <ul className="space-y-2 text-sm">
                <li><Link href="/service" className="hover:text-white">Integration</Link></li>
                <li><Link href="/docs" className="hover:text-white">API Docs</Link></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Support</h4>
              <ul className="space-y-2 text-sm">
                <li><Link href="/help" className="hover:text-white">Help Center</Link></li>
                <li><Link href="/privacy" className="hover:text-white">Privacy Policy</Link></li>
                <li><Link href="/terms" className="hover:text-white">Terms of Service</Link></li>
              </ul>
            </div>
          </div>
          <div className="border-t border-gray-800 mt-8 pt-8 text-center text-sm text-gray-400">
            © 2024 Digital Identity Platform. All rights reserved.
          </div>
        </div>
      </footer>
    </div>
  )
}
