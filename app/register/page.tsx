'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import { useAuth } from '@/contexts/AuthContext'
import { useToast } from '@/components/ui/simple-toast'
import { Eye, EyeOff, Mail, Lock, User, Phone, MapPin, ArrowRight, ShoppingBag, Heart, Sparkles } from 'lucide-react'

export default function RegisterPage() {
  const [formData, setFormData] = useState({
    email: '',
    password: '',
    confirmPassword: '',
    fullName: '',
    phone: '',
    address: '',
    city: '',
    state: '',
    zipCode: ''
  })
  const [showPassword, setShowPassword] = useState(false)
  const [showConfirmPassword, setShowConfirmPassword] = useState(false)
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState('')

  const { signUp } = useAuth()
  const router = useRouter()
  const { toast } = useToast()

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    })
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsLoading(true)
    setError('')

    // Validate passwords match
    if (formData.password !== formData.confirmPassword) {
      setError('Passwords do not match')
      setIsLoading(false)
      return
    }

    // Validate password length
    if (formData.password.length < 6) {
      setError('Password must be at least 6 characters long')
      setIsLoading(false)
      return
    }

    try {
      const userData = {
        fullName: formData.fullName,
        phone: formData.phone,
        address: formData.address,
        city: formData.city,
        state: formData.state,
        zipCode: formData.zipCode
      }

      const { error } = await signUp(formData.email, formData.password, userData)

      if (error) {
        setError(error.message || 'Registration failed')
      } else {
        // Show success toast
        toast({
          title: "Welcome to Khushi Hearing Aid Beauty!",
          description: "Your account has been created successfully. Start exploring our premium beauty collection.",
          variant: "default",
        })

        // Clear form data
        setFormData({
          email: '',
          password: '',
          confirmPassword: '',
          fullName: '',
          phone: '',
          address: '',
          city: '',
          state: '',
          zipCode: ''
        })

        // Redirect to account page after a short delay
        setTimeout(() => {
          router.push('/account')
        }, 3000)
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
          <div className="flex items-center justify-center space-x-3 mb-4">
            <div className="bg-gradient-to-r from-[#F7DDE2] to-[#E9E2FF] p-3 rounded-2xl shadow-lg border border-[#D9C4A3]/30">
              <ShoppingBag className="h-8 w-8 text-[#3F3F42]" />
            </div>
            <div className="flex flex-col">
              <span className="text-2xl font-bold text-[#3F3F42] font-cormorant">Khushi Hearing Aid</span>
              <span className="text-sm text-[#D9C4A3] font-medium font-poppins">BEAUTY STORE</span>
            </div>
          </div>
          <h1 className="text-3xl font-bold text-[#3F3F42] mb-2 font-cormorant">Create Account</h1>
          <p className="text-[#3F3F42] font-poppins">Join our beauty community</p>
        </div>

        {/* Registration Form */}
        <div className="bg-white/95 backdrop-blur-sm border-2 border-[#D9C4A3]/30 rounded-3xl shadow-xl p-8">
          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Full Name Field */}
            <div>
              <label htmlFor="fullName" className="block text-sm font-medium text-[#3F3F42] mb-2 font-poppins">
                Full Name
              </label>
              <div className="relative">
                <User className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-[#3F3F42]/60" />
                <input
                  id="fullName"
                  name="fullName"
                  type="text"
                  value={formData.fullName}
                  onChange={handleChange}
                  className="w-full pl-10 pr-4 py-3 bg-white/80 border border-[#D9C4A3]/30 rounded-xl text-[#3F3F42] placeholder-[#3F3F42]/50 focus:ring-2 focus:ring-[#D9C4A3] focus:border-transparent transition-colors font-poppins"
                  placeholder="Enter your full name"
                  required
                />
              </div>
            </div>

            {/* Email Field */}
            <div>
              <label htmlFor="email" className="block text-sm font-medium text-[#3F3F42] mb-2 font-poppins">
                Email Address
              </label>
              <div className="relative">
                <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-[#3F3F42]/60" />
                <input
                  id="email"
                  name="email"
                  type="email"
                  value={formData.email}
                  onChange={handleChange}
                  className="w-full pl-10 pr-4 py-3 bg-white/80 border border-[#D9C4A3]/30 rounded-xl text-[#3F3F42] placeholder-[#3F3F42]/50 focus:ring-2 focus:ring-[#D9C4A3] focus:border-transparent transition-colors font-poppins"
                  placeholder="Enter your email address"
                  required
                />
              </div>
            </div>

            {/* Phone Field */}
            <div>
              <label htmlFor="phone" className="block text-sm font-medium text-[#3F3F42] mb-2 font-poppins">
                Phone Number
              </label>
              <div className="relative">
                <Phone className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-[#3F3F42]/60" />
                <input
                  id="phone"
                  name="phone"
                  type="tel"
                  value={formData.phone}
                  onChange={handleChange}
                  className="w-full pl-10 pr-4 py-3 bg-white/80 border border-[#D9C4A3]/30 rounded-xl text-[#3F3F42] placeholder-[#3F3F42]/50 focus:ring-2 focus:ring-[#D9C4A3] focus:border-transparent transition-colors font-poppins"
                  placeholder="Enter your phone number"
                  required
                />
              </div>
            </div>

            {/* Address Field */}
            <div>
              <label htmlFor="address" className="block text-sm font-medium text-[#3F3F42] mb-2 font-poppins">
                Delivery Address
              </label>
              <div className="relative">
                <MapPin className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-[#3F3F42]/60" />
                <input
                  id="address"
                  name="address"
                  type="text"
                  value={formData.address}
                  onChange={handleChange}
                  className="w-full pl-10 pr-4 py-3 bg-white/80 border border-[#D9C4A3]/30 rounded-xl text-[#3F3F42] placeholder-[#3F3F42]/50 focus:ring-2 focus:ring-[#D9C4A3] focus:border-transparent transition-colors font-poppins"
                  placeholder="Enter your delivery address"
                  required
                />
              </div>
            </div>

            {/* City and State Row */}
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label htmlFor="city" className="block text-sm font-medium text-[#3F3F42] mb-2 font-poppins">
                  City
                </label>
                <input
                  id="city"
                  name="city"
                  type="text"
                  value={formData.city}
                  onChange={handleChange}
                  className="w-full px-4 py-3 bg-white/80 border border-[#D9C4A3]/30 rounded-xl text-[#3F3F42] placeholder-[#3F3F42]/50 focus:ring-2 focus:ring-[#D9C4A3] focus:border-transparent transition-colors font-poppins"
                  placeholder="City"
                  required
                />
              </div>
              <div>
                <label htmlFor="state" className="block text-sm font-medium text-[#3F3F42] mb-2 font-poppins">
                  State
                </label>
                <input
                  id="state"
                  name="state"
                  type="text"
                  value={formData.state}
                  onChange={handleChange}
                  className="w-full px-4 py-3 bg-white/80 border border-[#D9C4A3]/30 rounded-xl text-[#3F3F42] placeholder-[#3F3F42]/50 focus:ring-2 focus:ring-[#D9C4A3] focus:border-transparent transition-colors font-poppins"
                  placeholder="State"
                  required
                />
              </div>
            </div>

            {/* ZIP Code Field */}
            <div>
              <label htmlFor="zipCode" className="block text-sm font-medium text-[#3F3F42] mb-2 font-poppins">
                PIN Code
              </label>
              <input
                id="zipCode"
                name="zipCode"
                type="text"
                value={formData.zipCode}
                onChange={handleChange}
                className="w-full px-4 py-3 bg-white/80 border border-[#D9C4A3]/30 rounded-xl text-[#3F3F42] placeholder-[#3F3F42]/50 focus:ring-2 focus:ring-[#D9C4A3] focus:border-transparent transition-colors font-poppins"
                placeholder="Enter PIN code"
                required
              />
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
                  name="password"
                  type={showPassword ? 'text' : 'password'}
                  value={formData.password}
                  onChange={handleChange}
                  className="w-full pl-10 pr-12 py-3 bg-white/80 border border-[#D9C4A3]/30 rounded-xl text-[#3F3F42] placeholder-[#3F3F42]/50 focus:ring-2 focus:ring-[#D9C4A3] focus:border-transparent transition-colors font-poppins"
                  placeholder="Create a password"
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

            {/* Confirm Password Field */}
            <div>
              <label htmlFor="confirmPassword" className="block text-sm font-medium text-[#3F3F42] mb-2 font-poppins">
                Confirm Password
              </label>
              <div className="relative">
                <Lock className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-[#3F3F42]/60" />
                <input
                  id="confirmPassword"
                  name="confirmPassword"
                  type={showConfirmPassword ? 'text' : 'password'}
                  value={formData.confirmPassword}
                  onChange={handleChange}
                  className="w-full pl-10 pr-12 py-3 bg-white/80 border border-[#D9C4A3]/30 rounded-xl text-[#3F3F42] placeholder-[#3F3F42]/50 focus:ring-2 focus:ring-[#D9C4A3] focus:border-transparent transition-colors font-poppins"
                  placeholder="Confirm your password"
                  required
                />
                <button
                  type="button"
                  onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                  className="absolute right-3 top-1/2 transform -translate-y-1/2 text-[#3F3F42]/60 hover:text-[#D9C4A3] transition-colors"
                >
                  {showConfirmPassword ? <EyeOff className="h-5 w-5" /> : <Eye className="h-5 w-5" />}
                </button>
              </div>
            </div>

            {/* Error Message */}
            {error && (
              <div className="bg-[#F7DDE2] border border-[#F7DDE2] rounded-xl p-3">
                <p className="text-sm text-[#3F3F42] font-poppins">{error}</p>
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
                  Create Account
                  <ArrowRight className="ml-2 h-5 w-5" />
                </>
              )}
            </button>
          </form>

          {/* Links */}
          <div className="mt-6 text-center">
            <div className="text-sm text-[#3F3F42] font-poppins">
              Already have an account?{' '}
              <Link href="/login" className="text-[#D9C4A3] hover:text-[#3F3F42] hover:underline font-medium">
                Sign in here
              </Link>
            </div>
          </div>
        </div>

        {/* Benefits Section */}
        <div className="bg-white/95 backdrop-blur-sm border-2 border-[#D9C4A3]/30 rounded-3xl shadow-lg p-6">
          <h3 className="text-lg font-semibold text-[#3F3F42] mb-4 flex items-center gap-2 font-cormorant">
            <Sparkles className="h-5 w-5 text-[#D9C4A3]" />
            Account Benefits
          </h3>
          <div className="space-y-3">
            <div className="flex items-center gap-3">
              <Heart className="h-4 w-4 text-[#D9C4A3] flex-shrink-0" />
              <span className="text-sm text-[#3F3F42] font-poppins">Save your favorite beauty products</span>
            </div>
            <div className="flex items-center gap-3">
              <ShoppingBag className="h-4 w-4 text-[#D9C4A3] flex-shrink-0" />
              <span className="text-sm text-[#3F3F42] font-poppins">Faster checkout with saved addresses</span>
            </div>
            <div className="flex items-center gap-3">
              <Sparkles className="h-4 w-4 text-[#D9C4A3] flex-shrink-0" />
              <span className="text-sm text-[#3F3F42] font-poppins">Personalized beauty recommendations</span>
            </div>
            <div className="flex items-center gap-3">
              <MapPin className="h-4 w-4 text-[#D9C4A3] flex-shrink-0" />
              <span className="text-sm text-[#3F3F42] font-poppins">Track your orders and delivery</span>
            </div>
          </div>
        </div>

        {/* Quick Shopping Section */}
        <div className="bg-gradient-to-r from-[#F7DDE2] to-[#E9E2FF] border-2 border-[#D9C4A3]/30 rounded-3xl shadow-lg p-6">
          <h3 className="text-lg font-semibold text-[#3F3F42] mb-4 flex items-center gap-2 font-cormorant">
            <ShoppingBag className="h-5 w-5 text-[#3F3F42]" />
            Quick Shopping
          </h3>
          <div className="flex flex-col gap-3">
            <Link
              href="/products"
              className="w-full bg-white/80 text-[#3F3F42] py-2 px-4 rounded-xl font-semibold hover:bg-white transition-all duration-300 text-center hover:scale-105 border border-[#D9C4A3]/30 font-poppins"
            >
              Browse Products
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