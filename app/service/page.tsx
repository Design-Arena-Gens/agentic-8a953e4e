'use client'

import { useState } from 'react'
import { ShieldCheckIcon, CodeBracketIcon, KeyIcon, DocumentTextIcon, CheckCircleIcon } from '@heroicons/react/24/outline'
import Link from 'next/link'

export default function ServiceProvider() {
  const [apiKey, setApiKey] = useState('')
  const [showApiKey, setShowApiKey] = useState(false)

  const generateApiKey = () => {
    const key = 'sk_live_' + Math.random().toString(36).substring(2, 15) + Math.random().toString(36).substring(2, 15)
    setApiKey(key)
    setShowApiKey(true)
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
                <p className="text-sm text-gray-600">Service Provider Portal</p>
              </div>
            </div>
            <Link href="/" className="text-gray-700 hover:text-primary-600 transition text-sm font-medium">
              Back to Home
            </Link>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-6 py-12">
        {/* Hero Section */}
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">
            Integrate Digital Identity into Your Service
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Verify citizen identities, access verified credentials, and provide seamless authentication
            with our secure API
          </p>
        </div>

        {/* Benefits */}
        <div className="grid md:grid-cols-3 gap-8 mb-12">
          <div className="card text-center">
            <div className="bg-primary-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
              <ShieldCheckIcon className="h-8 w-8 text-primary-600" />
            </div>
            <h3 className="font-bold text-lg mb-2">Secure Verification</h3>
            <p className="text-gray-600 text-sm">
              Military-grade encryption and blockchain-anchored credentials ensure authenticity
            </p>
          </div>

          <div className="card text-center">
            <div className="bg-primary-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
              <CodeBracketIcon className="h-8 w-8 text-primary-600" />
            </div>
            <h3 className="font-bold text-lg mb-2">Easy Integration</h3>
            <p className="text-gray-600 text-sm">
              RESTful API with SDKs for popular languages. Get started in minutes
            </p>
          </div>

          <div className="card text-center">
            <div className="bg-primary-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
              <CheckCircleIcon className="h-8 w-8 text-primary-600" />
            </div>
            <h3 className="font-bold text-lg mb-2">Compliance Ready</h3>
            <p className="text-gray-600 text-sm">
              GDPR compliant, audit logs, and consent management built-in
            </p>
          </div>
        </div>

        {/* API Key Generator */}
        <div className="card max-w-3xl mx-auto mb-12">
          <h3 className="text-2xl font-bold mb-6 flex items-center">
            <KeyIcon className="h-7 w-7 mr-2 text-primary-600" />
            Generate API Key
          </h3>
          <p className="text-gray-600 mb-6">
            Get started by generating your API key. Use this key to authenticate your requests to our API.
          </p>

          {!showApiKey ? (
            <button onClick={generateApiKey} className="btn-primary">
              Generate API Key
            </button>
          ) : (
            <div className="space-y-4">
              <div className="bg-gray-50 border border-gray-200 rounded-lg p-4">
                <p className="text-sm text-gray-600 mb-2">Your API Key:</p>
                <code className="block bg-gray-900 text-green-400 p-3 rounded font-mono text-sm break-all">
                  {apiKey}
                </code>
              </div>
              <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4 text-sm text-yellow-800">
                <strong>Important:</strong> Store this key securely. Do not share it publicly.
              </div>
            </div>
          )}
        </div>

        {/* Integration Guide */}
        <div className="grid lg:grid-cols-2 gap-8 mb-12">
          <div className="card">
            <h3 className="text-xl font-bold mb-6 flex items-center">
              <CodeBracketIcon className="h-6 w-6 mr-2 text-primary-600" />
              Quick Start
            </h3>
            <div className="space-y-4">
              <div>
                <h4 className="font-semibold mb-2">1. Verify an Identity</h4>
                <div className="bg-gray-900 text-gray-100 p-4 rounded-lg font-mono text-xs overflow-x-auto">
                  <pre>{`POST /api/verify
Authorization: Bearer YOUR_API_KEY

{
  "userId": "user-123",
  "credentialType": "identity_card"
}`}</pre>
                </div>
              </div>

              <div>
                <h4 className="font-semibold mb-2">2. Request Credential Access</h4>
                <div className="bg-gray-900 text-gray-100 p-4 rounded-lg font-mono text-xs overflow-x-auto">
                  <pre>{`POST /api/credentials/request
Authorization: Bearer YOUR_API_KEY

{
  "userId": "user-123",
  "requiredFields": ["name", "dob", "address"],
  "purpose": "Tax filing verification"
}`}</pre>
                </div>
              </div>

              <div>
                <h4 className="font-semibold mb-2">3. Verify Response</h4>
                <div className="bg-gray-900 text-gray-100 p-4 rounded-lg font-mono text-xs overflow-x-auto">
                  <pre>{`{
  "verified": true,
  "userId": "user-123",
  "credentialHash": "0x1234...",
  "blockchainAnchor": "block-789",
  "timestamp": "2024-11-22T10:30:00Z"
}`}</pre>
                </div>
              </div>
            </div>
          </div>

          <div className="card">
            <h3 className="text-xl font-bold mb-6 flex items-center">
              <DocumentTextIcon className="h-6 w-6 mr-2 text-primary-600" />
              Use Cases
            </h3>
            <div className="space-y-6">
              <div>
                <h4 className="font-semibold mb-2">Government Services</h4>
                <ul className="text-sm text-gray-600 space-y-1">
                  <li>• Tax filing and verification</li>
                  <li>• Social benefits enrollment</li>
                  <li>• Permit applications</li>
                  <li>• Voting systems</li>
                </ul>
              </div>

              <div>
                <h4 className="font-semibold mb-2">Healthcare</h4>
                <ul className="text-sm text-gray-600 space-y-1">
                  <li>• Patient registration</li>
                  <li>• Insurance verification</li>
                  <li>• Prescription management</li>
                  <li>• Medical records access</li>
                </ul>
              </div>

              <div>
                <h4 className="font-semibold mb-2">Financial Services</h4>
                <ul className="text-sm text-gray-600 space-y-1">
                  <li>• KYC compliance</li>
                  <li>• Account opening</li>
                  <li>• Loan applications</li>
                  <li>• Age verification</li>
                </ul>
              </div>

              <div>
                <h4 className="font-semibold mb-2">Education</h4>
                <ul className="text-sm text-gray-600 space-y-1">
                  <li>• Student enrollment</li>
                  <li>• Diploma verification</li>
                  <li>• Scholarship applications</li>
                  <li>• Campus access control</li>
                </ul>
              </div>
            </div>
          </div>
        </div>

        {/* Features */}
        <div className="card mb-12">
          <h3 className="text-2xl font-bold mb-6">API Features</h3>
          <div className="grid md:grid-cols-2 gap-6">
            <div className="flex space-x-4">
              <CheckCircleIcon className="h-6 w-6 text-green-500 flex-shrink-0 mt-1" />
              <div>
                <h4 className="font-semibold mb-1">OAuth 2.0 / OpenID Connect</h4>
                <p className="text-sm text-gray-600">Industry-standard authentication protocols</p>
              </div>
            </div>
            <div className="flex space-x-4">
              <CheckCircleIcon className="h-6 w-6 text-green-500 flex-shrink-0 mt-1" />
              <div>
                <h4 className="font-semibold mb-1">Webhook Support</h4>
                <p className="text-sm text-gray-600">Real-time notifications for credential updates</p>
              </div>
            </div>
            <div className="flex space-x-4">
              <CheckCircleIcon className="h-6 w-6 text-green-500 flex-shrink-0 mt-1" />
              <div>
                <h4 className="font-semibold mb-1">Rate Limiting</h4>
                <p className="text-sm text-gray-600">10,000 requests per hour on standard plan</p>
              </div>
            </div>
            <div className="flex space-x-4">
              <CheckCircleIcon className="h-6 w-6 text-green-500 flex-shrink-0 mt-1" />
              <div>
                <h4 className="font-semibold mb-1">Sandbox Environment</h4>
                <p className="text-sm text-gray-600">Test integration without affecting production</p>
              </div>
            </div>
            <div className="flex space-x-4">
              <CheckCircleIcon className="h-6 w-6 text-green-500 flex-shrink-0 mt-1" />
              <div>
                <h4 className="font-semibold mb-1">Audit Logs</h4>
                <p className="text-sm text-gray-600">Complete history of all API requests</p>
              </div>
            </div>
            <div className="flex space-x-4">
              <CheckCircleIcon className="h-6 w-6 text-green-500 flex-shrink-0 mt-1" />
              <div>
                <h4 className="font-semibold mb-1">SDKs Available</h4>
                <p className="text-sm text-gray-600">JavaScript, Python, Java, C#, Go, PHP</p>
              </div>
            </div>
          </div>
        </div>

        {/* CTA */}
        <div className="text-center card bg-gradient-to-br from-primary-50 to-primary-100">
          <h3 className="text-2xl font-bold mb-4">Ready to Integrate?</h3>
          <p className="text-gray-600 mb-6 max-w-2xl mx-auto">
            Contact our integration team to get started with a production API key and access to our full documentation
          </p>
          <div className="flex justify-center space-x-4">
            <button className="btn-primary">
              Contact Sales
            </button>
            <button className="btn-secondary">
              View Full Documentation
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
