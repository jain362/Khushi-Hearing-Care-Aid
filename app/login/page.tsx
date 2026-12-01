'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import { useAuth } from '@/contexts/AuthContext'
import { Eye, EyeOff, Mail, Lock, ArrowRight, ShoppingBag, Shield, Users, Sparkles, Heart } from 'lucide-react'

export default function LoginPage() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [showPassword, setShowPassword] = useState(false)
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState('')

  const { signIn } = useAuth()
  const router = useRouter()

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsLoading(true)
    setError('')

    try {
      const { error } = await signIn(email, password)

      if (error) {
        setError(error.message || 'Login failed')
      } else {
        // Redirect to account dashboard on successful login
        router.push('/account')
      }
    } catch (err: any) {
      setError(err.message || 'An unexpected error occurred')
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#F7DDE2] via-[#FFEDE3] to-[#E9E2FF] flex items-center justify-center p-4 relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0">
        <div className="absolute top-20 left-20 w-64 h-64 bg-[#F7DDE2] rounded-full blur-3xl opacity-60"></div>
        <div className="absolute bottom-20 right-20 w-80 h-80 bg-[#E9E2FF] rounded-full blur-3xl opacity-60"></div>
        <div className="absolute inset-0 opacity-20">
          <div className="absolute inset-0" style={{
            backgroundImage: `
              radial-gradient(circle at 20% 20%, #D9C4A3 1px, transparent 1px),
              radial-gradient(circle at 80% 80%, #E9E2FF 1px, transparent 1px)
            `,
            backgroundSize: '60px 60px'
          }} />
        </div>
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-md w-full space-y-8">
        {/* Header */}
        <div className="text-center">
          <div className="flex items-center justify-center space-x-3 mb-6">
            <div className="bg-gradient-to-r from-[#F7DDE2] to-[#E9E2FF] p-3 rounded-2xl shadow-lg border border-[#D9C4A3]/30">
              <ShoppingBag className="h-8 w-8 text-[#3F3F42]" />
            </div>
            <div className="flex flex-col text-left">
              <span className="text-2xl font-bold text-[#3F3F42] font-cormorant">Khushi Hearing Aid</span>
              <span className="text-sm text-[#D9C4A3] font-medium font-poppins">BEAUTY STORE</span>
            </div>
          </div>
          <h1 className="text-3xl font-bold text-[#3F3F42] mb-3 font-cormorant">Welcome Back</h1>
          <p className="text-[#3F3F42] font-poppins">Sign in to your beauty account</p>
        </div>

        {/* Login Form */}
        <div className="bg-white/95 backdrop-blur-sm border-2 border-[#D9C4A3]/30 rounded-3xl shadow-xl p-8">
          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Email Field */}
            <div>
              <label htmlFor="email" className="block text-sm font-medium text-[#3F3F42] mb-2 font-poppins">
                Email Address
              </label>
              <div className="relative">
                <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-[#3F3F42]/60" />
                <input
                  id="email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full pl-10 pr-4 py-3 bg-white/80 border border-[#D9C4A3]/30 rounded-xl text-[#3F3F42] placeholder-[#3F3F42]/50 focus:ring-2 focus:ring-[#D9C4A3] focus:border-transparent transition-colors font-poppins"
                  placeholder="Enter your email address"
                  required
                />
              </div>
            </div>

            {/* Password Field */}
            <div>
              <label htmlFor="password" className="block text-sm font-medium text-[#3F3F42] mb-2 font-poppins">
                Password
              </label>
              <div className="relative">
                <Lock className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-[#3F3F42]/60" />
                <input
                  id="password"
                  type={showPassword ? 'text' : 'password'}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full pl-10 pr-12 py-3 bg-white/80 border border-[#D9C4A3]/30 rounded-xl text-[#3F3F42] placeholder-[#3F3F42]/50 focus:ring-2 focus:ring-[#D9C4A3] focus:border-transparent transition-colors font-poppins"
                  placeholder="Enter your password"
                  required
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 transform -translate-y-1/2 text-[#3F3F42]/60 hover:text-[#D9C4A3] transition-colors"
                >
                  {showPassword ? <EyeOff className="h-5 w-5" /> : <Eye className="h-5 w-5" />}
                </button>
              </div>
            </div>

            {/* Error Message */}
            {error && (
              <div className="bg-[#F7DDE2] border border-[#F7DDE2] rounded-xl p-4">
                <p className="text-sm text-[#3F3F42] flex items-center gap-2 font-poppins">
                  <Shield className="h-4 w-4" />
                  {error}
                </p>
              </div>
            )}

            {/* Submit Button */}
            <button
              type="submit"
              disabled={isLoading}
              className="w-full bg-gradient-to-r from-[#F7DDE2] to-[#E9E2FF] text-[#3F3F42] py-3 px-4 rounded-xl font-semibold hover:shadow-lg transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center hover:scale-105 border border-[#D9C4A3]/30 font-poppins"
            >
              {isLoading ? (
                <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-[#3F3F42]"></div>
              ) : (
                <>
                  Sign In to Your Account
                  <ArrowRight className="ml-2 h-5 w-5" />
                </>
              )}
            </button>
          </form>

          {/* Links */}
          <div className="mt-6 text-center space-y-4">
            <Link
              href="/forgot-password"
              className="text-sm text-[#D9C4A3] hover:text-[#3F3F42] hover:underline font-medium font-poppins"
            >
              Forgot your password?
            </Link>

            <div className="text-sm text-[#3F3F42] font-poppins">
              New to Khushi Hearing Aid?{' '}
              <Link href="/register" className="text-[#D9C4A3] hover:text-[#3F3F42] hover:underline font-semibold">
                Create an account
              </Link>
            </div>
          </div>
        </div>

        {/* Benefits */}
        <div className="bg-white/95 backdrop-blur-sm border-2 border-[#D9C4A3]/30 rounded-3xl shadow-lg p-6">
          <h3 className="text-lg font-semibold text-[#3F3F42] mb-4 flex items-center gap-2 font-cormorant">
            <Sparkles className="h-5 w-5 text-[#D9C4A3]" />
            Account Benefits
          </h3>
          <div className="space-y-3">
            <div className="flex items-center gap-3">
              <div className="w-2 h-2 bg-[#D9C4A3] rounded-full"></div>
              <span className="text-sm text-[#3F3F42] font-poppins">Track your orders and deliveries</span>
            </div>
            <div className="flex items-center gap-3">
              <div className="w-2 h-2 bg-[#D9C4A3] rounded-full"></div>
              <span className="text-sm text-[#3F3F42] font-poppins">Save your favorite products</span>
            </div>
            <div className="flex items-center gap-3">
              <div className="w-2 h-2 bg-[#D9C4A3] rounded-full"></div>
              <span className="text-sm text-[#3F3F42] font-poppins">Get personalized beauty recommendations</span>
            </div>
            <div className="flex items-center gap-3">
              <div className="w-2 h-2 bg-[#D9C4A3] rounded-full"></div>
              <span className="text-sm text-[#3F3F42] font-poppins">Access exclusive offers and discounts</span>
            </div>
          </div>
        </div>

        {/* Quick Actions */}
        <div className="bg-gradient-to-r from-[#F7DDE2] to-[#E9E2FF] border-2 border-[#D9C4A3]/30 rounded-3xl shadow-lg p-6">
          <h3 className="text-lg font-semibold text-[#3F3F42] mb-4 flex items-center gap-2 font-cormorant">
            <Heart className="h-5 w-5 text-[#3F3F42]" />
            Quick Shopping
          </h3>
          <div className="flex flex-col gap-3">
            <Link
              href="/products"
              className="w-full bg-white/80 text-[#3F3F42] py-2 px-4 rounded-xl font-semibold hover:bg-white transition-all duration-300 text-center hover:scale-105 border border-[#D9C4A3]/30 font-poppins"
            >
              Continue Shopping
            </Link>
            <Link
              href="/contact"
              className="w-full bg-[#3F3F42] text-white py-2 px-4 rounded-xl font-semibold hover:bg-[#2A2A2C] transition-all duration-300 text-center hover:scale-105 font-poppins"
            >
              Get Beauty Advice
            </Link>
          </div>
        </div>

        {/* Back to Home */}
        <div className="text-center">
          <Link
            href="/"
            className="text-sm text-[#3F3F42] hover:text-[#D9C4A3] hover:underline font-medium font-poppins"
          >
            ← Back to Home
          </Link>
        </div>
      </div>
    </div>
  )
}