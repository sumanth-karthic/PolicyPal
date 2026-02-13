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
} from "lucide-react"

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
    <div className="min-h-screen bg-background flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,hsl(234_89%_56%/0.06),transparent_60%)]" />
      <FadeIn delay={100}>
        <div className="w-full max-w-md relative">
          <button
            onClick={() => setCurrentPage("landing")}
            className="flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors mb-6 group"
          >
            <ArrowLeft className="h-4 w-4 group-hover:-translate-x-1 transition-transform" />
            <span className="text-sm">Back</span>
          </button>

          <AnimatedCard delay={200}>
            <div className="bg-card rounded-2xl border border-border shadow-xl shadow-primary/5 p-8">
              <div className="flex items-center gap-2 justify-center mb-2">
                <div className="h-10 w-10 rounded-xl bg-primary flex items-center justify-center">
                  <Sparkles className="h-5 w-5 text-primary-foreground" />
                </div>
              </div>
              <h1 className="text-2xl font-bold text-center text-foreground mb-1">
                Welcome back
              </h1>
              <p className="text-center text-muted-foreground text-sm mb-8">
                {t("login")} to continue to your dashboard
              </p>

              {/* Login method toggle */}
              <div className="flex bg-secondary rounded-xl p-1 mb-6">
                <button
                  className={`flex-1 py-2.5 text-sm font-medium rounded-lg transition-all duration-300 ${
                    loginMethod === "phone"
                      ? "bg-card text-foreground shadow-sm"
                      : "text-muted-foreground hover:text-foreground"
                  }`}
                  onClick={() => setLoginMethod("phone")}
                >
                  Phone
                </button>
                <button
                  className={`flex-1 py-2.5 text-sm font-medium rounded-lg transition-all duration-300 ${
                    loginMethod === "email"
                      ? "bg-card text-foreground shadow-sm"
                      : "text-muted-foreground hover:text-foreground"
                  }`}
                  onClick={() => setLoginMethod("email")}
                >
                  Email
                </button>
              </div>

              <div className="space-y-4">
                <div>
                  <Label className="text-sm font-medium text-foreground">
                    {loginMethod === "phone" ? "Phone Number" : "Email Address"}
                  </Label>
                  <div className="relative mt-1.5">
                    {loginMethod === "phone" ? (
                      <Phone className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                    ) : (
                      <Mail className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                    )}
                    <Input
                      type={loginMethod === "phone" ? "tel" : "email"}
                      placeholder={
                        loginMethod === "phone"
                          ? "+91 98765 43210"
                          : "you@example.com"
                      }
                      className="pl-10 h-12 bg-secondary/50 border-border text-foreground placeholder:text-muted-foreground rounded-xl focus:ring-2 focus:ring-primary/20 transition-all"
                    />
                  </div>
                </div>

                <div>
                  <Label className="text-sm font-medium text-foreground">Password</Label>
                  <div className="relative mt-1.5">
                    <Lock className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                    <Input
                      type={showPassword ? "text" : "password"}
                      placeholder="Enter password"
                      className="pl-10 pr-10 h-12 bg-secondary/50 border-border text-foreground placeholder:text-muted-foreground rounded-xl focus:ring-2 focus:ring-primary/20 transition-all"
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground transition-colors"
                    >
                      {showPassword ? (
                        <EyeOff className="h-4 w-4" />
                      ) : (
                        <Eye className="h-4 w-4" />
                      )}
                    </button>
                  </div>
                </div>

                <Button
                  className="w-full h-12 bg-primary text-primary-foreground hover:bg-primary/90 rounded-xl text-base font-medium shadow-lg shadow-primary/25 transition-all duration-300 hover:shadow-xl hover:shadow-primary/30 hover:-translate-y-0.5"
                  onClick={handleLogin}
                >
                  {t("login")}
                </Button>
              </div>

              <div className="mt-6 text-center">
                <button
                  onClick={() => setCurrentPage("otp")}
                  className="text-sm text-primary hover:text-primary/80 transition-colors font-medium"
                >
                  Login with OTP instead
                </button>
              </div>

              <div className="mt-6 text-center text-sm text-muted-foreground">
                {"Don't have an account? "}
                <button
                  onClick={() => setCurrentPage("signup")}
                  className="text-primary hover:text-primary/80 transition-colors font-medium"
                >
                  {t("signup")}
                </button>
              </div>
            </div>
          </AnimatedCard>
        </div>
      </FadeIn>
    </div>
  )
}

export function SignupPage() {
  const { setCurrentPage, setIsLoggedIn } = useAppContext()
  const t = useTranslation()
  const [showPassword, setShowPassword] = useState(false)
  const [showConfirm, setShowConfirm] = useState(false)

  const handleSignup = () => {
    setCurrentPage("otp")
  }

  return (
    <div className="min-h-screen bg-background flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,hsl(234_89%_56%/0.06),transparent_60%)]" />
      <FadeIn delay={100}>
        <div className="w-full max-w-md relative">
          <button
            onClick={() => setCurrentPage("landing")}
            className="flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors mb-6 group"
          >
            <ArrowLeft className="h-4 w-4 group-hover:-translate-x-1 transition-transform" />
            <span className="text-sm">Back</span>
          </button>

          <AnimatedCard delay={200}>
            <div className="bg-card rounded-2xl border border-border shadow-xl shadow-primary/5 p-8">
              <div className="flex items-center gap-2 justify-center mb-2">
                <div className="h-10 w-10 rounded-xl bg-primary flex items-center justify-center">
                  <Sparkles className="h-5 w-5 text-primary-foreground" />
                </div>
              </div>
              <h1 className="text-2xl font-bold text-center text-foreground mb-1">
                Create your account
              </h1>
              <p className="text-center text-muted-foreground text-sm mb-8">
                Start discovering schemes for you
              </p>

              <div className="space-y-4">
                <div>
                  <Label className="text-sm font-medium text-foreground">Full Name</Label>
                  <div className="relative mt-1.5">
                    <User className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                    <Input
                      placeholder="Enter your full name"
                      className="pl-10 h-12 bg-secondary/50 border-border text-foreground placeholder:text-muted-foreground rounded-xl focus:ring-2 focus:ring-primary/20 transition-all"
                    />
                  </div>
                </div>

                <div>
                  <Label className="text-sm font-medium text-foreground">Phone Number</Label>
                  <div className="relative mt-1.5">
                    <Phone className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                    <Input
                      type="tel"
                      placeholder="+91 98765 43210"
                      className="pl-10 h-12 bg-secondary/50 border-border text-foreground placeholder:text-muted-foreground rounded-xl focus:ring-2 focus:ring-primary/20 transition-all"
                    />
                  </div>
                </div>

                <div>
                  <Label className="text-sm font-medium text-foreground">
                    Email <span className="text-muted-foreground">(optional)</span>
                  </Label>
                  <div className="relative mt-1.5">
                    <Mail className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                    <Input
                      type="email"
                      placeholder="you@example.com"
                      className="pl-10 h-12 bg-secondary/50 border-border text-foreground placeholder:text-muted-foreground rounded-xl focus:ring-2 focus:ring-primary/20 transition-all"
                    />
                  </div>
                </div>

                <div>
                  <Label className="text-sm font-medium text-foreground">Password</Label>
                  <div className="relative mt-1.5">
                    <Lock className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                    <Input
                      type={showPassword ? "text" : "password"}
                      placeholder="Create password"
                      className="pl-10 pr-10 h-12 bg-secondary/50 border-border text-foreground placeholder:text-muted-foreground rounded-xl focus:ring-2 focus:ring-primary/20 transition-all"
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground transition-colors"
                    >
                      {showPassword ? (
                        <EyeOff className="h-4 w-4" />
                      ) : (
                        <Eye className="h-4 w-4" />
                      )}
                    </button>
                  </div>
                </div>

                <div>
                  <Label className="text-sm font-medium text-foreground">Confirm Password</Label>
                  <div className="relative mt-1.5">
                    <Lock className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                    <Input
                      type={showConfirm ? "text" : "password"}
                      placeholder="Confirm password"
                      className="pl-10 pr-10 h-12 bg-secondary/50 border-border text-foreground placeholder:text-muted-foreground rounded-xl focus:ring-2 focus:ring-primary/20 transition-all"
                    />
                    <button
                      type="button"
                      onClick={() => setShowConfirm(!showConfirm)}
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground transition-colors"
                    >
                      {showConfirm ? (
                        <EyeOff className="h-4 w-4" />
                      ) : (
                        <Eye className="h-4 w-4" />
                      )}
                    </button>
                  </div>
                </div>

                <Button
                  className="w-full h-12 bg-primary text-primary-foreground hover:bg-primary/90 rounded-xl text-base font-medium shadow-lg shadow-primary/25 transition-all duration-300 hover:shadow-xl hover:shadow-primary/30 hover:-translate-y-0.5"
                  onClick={handleSignup}
                >
                  {t("signup")}
                </Button>
              </div>

              <div className="mt-6 text-center text-sm text-muted-foreground">
                Already have an account?{" "}
                <button
                  onClick={() => setCurrentPage("login")}
                  className="text-primary hover:text-primary/80 transition-colors font-medium"
                >
                  {t("login")}
                </button>
              </div>
            </div>
          </AnimatedCard>
        </div>
      </FadeIn>
    </div>
  )
}

export function OTPPage() {
  const { setCurrentPage, setIsLoggedIn } = useAppContext()
  const [otp, setOtp] = useState(["", "", "", "", "", ""])
  const [timer, setTimer] = useState(30)

  useEffect(() => {
    if (timer <= 0) return
    const interval = setInterval(() => {
      setTimer((prev) => prev - 1)
    }, 1000)
    return () => clearInterval(interval)
  }, [timer])

  const handleOtpChange = (index: number, value: string) => {
    if (value.length > 1) return
    const newOtp = [...otp]
    newOtp[index] = value
    setOtp(newOtp)
    if (value && index < 5) {
      const next = document.getElementById(`otp-${index + 1}`)
      next?.focus()
    }
  }

  const handleVerify = () => {
    setIsLoggedIn(true)
    setCurrentPage("dashboard")
  }

  return (
    <div className="min-h-screen bg-background flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,hsl(234_89%_56%/0.06),transparent_60%)]" />
      <FadeIn delay={100}>
        <div className="w-full max-w-md relative">
          <button
            onClick={() => setCurrentPage("login")}
            className="flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors mb-6 group"
          >
            <ArrowLeft className="h-4 w-4 group-hover:-translate-x-1 transition-transform" />
            <span className="text-sm">Back</span>
          </button>

          <AnimatedCard delay={200}>
            <div className="bg-card rounded-2xl border border-border shadow-xl shadow-primary/5 p-8">
              <div className="flex items-center gap-2 justify-center mb-2">
                <div className="h-10 w-10 rounded-xl bg-primary flex items-center justify-center">
                  <Phone className="h-5 w-5 text-primary-foreground" />
                </div>
              </div>
              <h1 className="text-2xl font-bold text-center text-foreground mb-1">
                Verify your phone
              </h1>
              <p className="text-center text-muted-foreground text-sm mb-8">
                We sent a 6-digit code to +91 98765 XXXXX
              </p>

              <div className="flex gap-3 justify-center mb-8">
                {otp.map((digit, i) => (
                  <input
                    key={i}
                    id={`otp-${i}`}
                    type="text"
                    inputMode="numeric"
                    maxLength={1}
                    value={digit}
                    onChange={(e) => handleOtpChange(i, e.target.value)}
                    className="w-12 h-14 text-center text-xl font-bold bg-secondary/50 border border-border rounded-xl text-foreground focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary transition-all duration-200"
                  />
                ))}
              </div>

              <Button
                className="w-full h-12 bg-primary text-primary-foreground hover:bg-primary/90 rounded-xl text-base font-medium shadow-lg shadow-primary/25 transition-all duration-300 hover:shadow-xl hover:shadow-primary/30 hover:-translate-y-0.5"
                onClick={handleVerify}
              >
                Verify & Continue
              </Button>

              <div className="mt-6 text-center">
                <p className="text-sm text-muted-foreground mb-2">
                  {"Didn't receive the code?"}
                </p>
                <button
                  className="text-sm text-primary hover:text-primary/80 transition-colors font-medium disabled:opacity-50 disabled:cursor-not-allowed"
                  disabled={timer > 0}
                  onClick={() => setTimer(30)}
                >
                  {timer > 0 ? `Resend in ${timer}s` : "Resend OTP"}
                </button>
              </div>
            </div>
          </AnimatedCard>
        </div>
      </FadeIn>
    </div>
  )
}
