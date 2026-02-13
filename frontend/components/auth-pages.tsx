"use client"

import { useState, useEffect } from "react"
import { useAppContext, useTranslation } from "@/lib/app-context"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { FadeIn, AnimatedCard } from "@/components/animations"
import {
  Sparkles,
  Eye,
  EyeOff,
  ArrowLeft,
  Phone,
  Mail,
  Lock,
  User,
  CheckCircle2,
  ArrowRight
} from "lucide-react"

// Shared Layout Component for Auth
function AuthLayout({ children, testimonial }: { children: React.ReactNode, testimonial: { quote: string, author: string, role: string } }) {
  const { setCurrentPage } = useAppContext()

  return (
    <div className="min-h-screen bg-white flex">
      {/* Left Side - Visuals & Testimonials (Hidden on Mobile) */}
      <div className="hidden lg:flex lg:w-1/2 bg-slate-900 relative overflow-hidden items-center justify-center p-12">
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1557804506-669a67965ba0?ixlib=rb-4.0.3&auto=format&fit=crop&w=1574&q=80')] bg-cover bg-center opacity-20 mix-blend-overlay" />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-slate-900/40 to-transparent" />

        <div className="relative z-10 max-w-lg space-y-8">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 text-white text-xs border border-white/10 backdrop-blur-md">
            <Sparkles className="h-3 w-3 text-yellow-400" />
            <span>Trusted by 10 Lakh+ Citizens</span>
          </div>

          <h1 className="text-4xl md:text-5xl font-bold text-white tracking-tight leading-tight">
            Access your government benefits in <span className="text-blue-400">minutes</span>, not months.
          </h1>

          <div className="bg-white/10 backdrop-blur-xl border border-white/10 rounded-2xl p-6">
            <div className="flex gap-1 mb-4">
              {[1, 2, 3, 4, 5].map(i => <Sparkles key={i} className="h-4 w-4 text-yellow-400 fill-yellow-400" />)}
            </div>
            <p className="text-lg text-slate-200 italic mb-4">"{testimonial.quote}"</p>
            <div className="flex items-center gap-4">
              <div className="h-10 w-10 rounded-full bg-slate-700 flex items-center justify-center text-white font-bold text-sm">
                {testimonial.author.charAt(0)}
              </div>
              <div>
                <div className="font-bold text-white">{testimonial.author}</div>
                <div className="text-sm text-slate-400">{testimonial.role}</div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Right Side - Form */}
      <div className="w-full lg:w-1/2 flex items-center justify-center p-6 lg:p-12 relative">
        <button
          onClick={() => setCurrentPage("landing")}
          className="absolute top-6 left-6 lg:top-12 lg:left-12 flex items-center gap-2 text-slate-500 hover:text-slate-900 transition-colors"
        >
          <ArrowLeft className="h-4 w-4" /> Back
        </button>

        <div className="w-full max-w-md">
          {children}
        </div>
      </div>
    </div>
  )
}

export function LoginPage() {
  const { setCurrentPage, setIsLoggedIn } = useAppContext()
  const t = useTranslation()
  const [showPassword, setShowPassword] = useState(false)
  const [loginMethod, setLoginMethod] = useState<"phone" | "email">("phone")

  const handleLogin = () => {
    setIsLoggedIn(true)
    setCurrentPage("dashboard")
  }

  return (
    <AuthLayout testimonial={{ quote: "I found a scholarship I didn't even know existed. PolicyPal handled all the paperwork for me!", author: "Priya S.", role: "Engineering Student" }}>
      <FadeIn>
        <div className="space-y-2 mb-8">
          <h2 className="text-3xl font-bold tracking-tight text-slate-900">Welcome back</h2>
          <p className="text-slate-500">Please enter your details to sign in.</p>
        </div>

        {/* Toggle */}
        <div className="flex bg-slate-100 p-1 rounded-xl mb-8">
          <button
            className={`flex-1 py-2 text-sm font-semibold rounded-lg transition-all ${loginMethod === "phone" ? "bg-white text-slate-900 shadow-sm" : "text-slate-500 hover:text-slate-700"}`}
            onClick={() => setLoginMethod("phone")}
          >
            Phone
          </button>
          <button
            className={`flex-1 py-2 text-sm font-semibold rounded-lg transition-all ${loginMethod === "email" ? "bg-white text-slate-900 shadow-sm" : "text-slate-500 hover:text-slate-700"}`}
            onClick={() => setLoginMethod("email")}
          >
            Email
          </button>
        </div>

        <div className="space-y-5">
          <div className="space-y-2">
            <Label className="text-slate-700 font-medium">{loginMethod === "phone" ? "Phone Number" : "Email Address"}</Label>
            <div className="relative">
              {loginMethod === "phone" ? (
                <Phone className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-slate-400" />
              ) : (
                <Mail className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-slate-400" />
              )}
              <Input
                className="pl-10 h-12 bg-slate-50 border-slate-200 focus:bg-white transition-all"
                placeholder={loginMethod === "phone" ? "+91 98765 43210" : "you@example.com"}
              />
            </div>
          </div>

          <div className="space-y-2">
            <div className="flex justify-between">
              <Label className="text-slate-700 font-medium">Password</Label>
              <button className="text-xs font-semibold text-primary hover:underline">Forgot password?</button>
            </div>
            <div className="relative">
              <Lock className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-slate-400" />
              <Input
                type={showPassword ? "text" : "password"}
                className="pl-10 h-12 bg-slate-50 border-slate-200 focus:bg-white transition-all"
                placeholder="••••••••"
              />
              <button onClick={() => setShowPassword(!showPassword)} className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600">
                {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
              </button>
            </div>
          </div>

          <Button onClick={handleLogin} className="w-full h-12 text-lg bg-slate-900 hover:bg-slate-800 text-white rounded-xl shadow-lg shadow-slate-900/20">
            Sign In
          </Button>

          <div className="relative my-8">
            <div className="absolute inset-0 flex items-center"><div className="w-full border-t border-slate-200"></div></div>
            <div className="relative flex justify-center text-xs uppercase"><span className="bg-white px-2 text-slate-400 font-medium tracking-wide">Or continue with</span></div>
          </div>

          <Button variant="outline" onClick={() => setCurrentPage("otp")} className="w-full h-12 rounded-xl border-slate-200 hover:bg-slate-50 font-semibold text-slate-600">
            Login with OTP
          </Button>

          <p className="text-center text-sm text-slate-500 mt-6">
            Don't have an account? <button onClick={() => setCurrentPage("signup")} className="font-bold text-primary hover:underline">Sign up for free</button>
          </p>
        </div>
      </FadeIn>
    </AuthLayout>
  )
}

export function SignupPage() {
  const { setCurrentPage } = useAppContext()
  const t = useTranslation()

  return (
    <AuthLayout testimonial={{ quote: "Applying for the startup grant was seamless. I tracked my application in real-time.", author: "Arun K.", role: "Small Business Owner" }}>
      <FadeIn>
        <div className="space-y-2 mb-8">
          <h2 className="text-3xl font-bold tracking-tight text-slate-900">Create account</h2>
          <p className="text-slate-500">Start discovering schemes you're eligible for.</p>
        </div>

        <div className="space-y-5">
          <div className="space-y-2">
            <Label className="text-slate-700 font-medium">Full Name</Label>
            <Input
              className="h-12 bg-slate-50 border-slate-200 focus:bg-white transition-all"
              placeholder="e.g. Rahul Kumar"
            />
          </div>

          <div className="space-y-2">
            <Label className="text-slate-700 font-medium">Phone Number</Label>
            <Input
              className="h-12 bg-slate-50 border-slate-200 focus:bg-white transition-all"
              placeholder="+91 98765 43210"
            />
          </div>

          <div className="space-y-2">
            <Label className="text-slate-700 font-medium">Password</Label>
            <Input
              type="password"
              className="h-12 bg-slate-50 border-slate-200 focus:bg-white transition-all"
              placeholder="Create a strong password"
            />
          </div>

          <div className="flex gap-2 items-start p-3 bg-blue-50 rounded-lg text-xs text-blue-700">
            <CheckCircle2 className="h-4 w-4 shrink-0 mt-0.5" />
            We'll send you an OTP to verify your number and activate your account.
          </div>

          <Button onClick={() => setCurrentPage("otp")} className="w-full h-12 text-lg bg-slate-900 hover:bg-slate-800 text-white rounded-xl shadow-lg shadow-slate-900/20 group">
            Create Account <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
          </Button>

          <p className="text-center text-sm text-slate-500 mt-6">
            Already have an account? <button onClick={() => setCurrentPage("login")} className="font-bold text-primary hover:underline">Sign in</button>
          </p>
        </div>
      </FadeIn>
    </AuthLayout>
  )
}

export function OTPPage() {
  const { setCurrentPage, setIsLoggedIn } = useAppContext()
  const [otp, setOtp] = useState(["", "", "", "", "", ""])

  const handleOtpChange = (index: number, value: string) => {
    if (value.length > 1) return
    const newOtp = [...otp]
    newOtp[index] = value
    setOtp(newOtp)
    if (value && index < 5) {
      document.getElementById(`otp-${index + 1}`)?.focus()
    }
  }

  return (
    <AuthLayout testimonial={{ quote: "Finally, a platform that understands my language and needs. Highly recommended!", author: "Lakshmi M.", role: "Homemaker" }}>
      <FadeIn>
        <div className="space-y-2 mb-8 text-center lg:text-left">
          <div className="h-16 w-16 bg-blue-50 rounded-2xl flex items-center justify-center mb-6 mx-auto lg:mx-0">
            <Phone className="h-8 w-8 text-blue-600" />
          </div>
          <h2 className="text-3xl font-bold tracking-tight text-slate-900">Verify it's you</h2>
          <p className="text-slate-500">We sent a 6-digit code to <span className="font-semibold text-slate-900">+91 98765 XXXXX</span></p>
        </div>

        <div className="space-y-8">
          <div className="flex gap-2 sm:gap-4 justify-center lg:justify-start">
            {otp.map((digit, i) => (
              <input
                key={i}
                id={`otp-${i}`}
                type="text"
                inputMode="numeric"
                maxLength={1}
                value={digit}
                onChange={(e) => handleOtpChange(i, e.target.value)}
                className="w-10 h-14 sm:w-14 sm:h-16 text-center text-2xl font-bold bg-white border-2 border-slate-200 rounded-xl focus:border-primary focus:ring-4 focus:ring-primary/10 transition-all outline-none"
              />
            ))}
          </div>

          <Button
            onClick={() => { setIsLoggedIn(true); setCurrentPage("dashboard") }}
            className="w-full h-12 text-lg bg-slate-900 hover:bg-slate-800 text-white rounded-xl shadow-lg"
          >
            Verify & Continue
          </Button>

          <div className="text-center lg:text-left">
            <button className="text-sm font-semibold text-slate-500 hover:text-slate-900 underline decoration-slate-300 underline-offset-4">Resend Code</button>
          </div>
        </div>
      </FadeIn>
    </AuthLayout>
  )
}
