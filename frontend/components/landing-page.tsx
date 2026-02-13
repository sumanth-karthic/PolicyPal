"use client"

import { useAppContext, useTranslation } from "@/lib/app-context"
import { Button } from "@/components/ui/button"
import { FadeIn, AnimatedCard } from "@/components/animations"
import { motion, useScroll, useTransform } from "framer-motion"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import {
  Shield,
  Search,
  FileText,
  MessageCircle,
  ChevronRight,
  Sparkles,
  Globe,
  Users,
  Zap,
  ArrowRight,
  CheckCircle2,
  TrendingUp,
  Lock,
  Smartphone,
  CreditCard,
  Bell,
} from "lucide-react"
import type { Language } from "@/lib/app-context"
import { useState, useEffect, useRef } from "react"

export function LandingPage() {
  const { setCurrentPage, language, setLanguage } = useAppContext()
  const t = useTranslation()
  const [chatStep, setChatStep] = useState(0)
  const targetRef = useRef(null)
  const { scrollYProgress } = useScroll({
    target: targetRef,
    offset: ["start end", "end start"],
  })

  // Chat animation sequence
  useEffect(() => {
    const timer = setInterval(() => {
      setChatStep((prev) => (prev < 3 ? prev + 1 : 0))
    }, 4000)
    return () => clearInterval(timer)
  }, [])

  return (
    <div className="min-h-screen bg-background font-sans selection:bg-primary/20 overflow-x-hidden">
      {/* Navbar with Glassmorphism */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-background/60 backdrop-blur-xl border-b border-white/10 supports-[backdrop-filter]:bg-background/40">
        <div className="max-w-7xl mx-auto flex items-center justify-between px-6 py-4">
          <FadeIn direction="left" delay={0}>
            <div className="flex items-center gap-2 group cursor-pointer" onClick={() => setCurrentPage("landing")}>
              <div className="h-10 w-10 rounded-xl bg-gradient-to-br from-primary to-blue-600 flex items-center justify-center shadow-lg shadow-primary/20 group-hover:scale-105 transition-transform duration-300">
                <Sparkles className="h-5 w-5 text-white" />
              </div>
              <span className="font-bold text-xl text-foreground tracking-tight group-hover:text-primary transition-colors">{t("appName")}</span>
            </div>
          </FadeIn>
          <FadeIn direction="right" delay={100}>
            <div className="flex items-center gap-4">
              <Select
                value={language}
                onValueChange={(v) => setLanguage(v as Language)}
              >
                <SelectTrigger className="w-[120px] h-10 text-sm bg-secondary/50 border-border/50 focus:ring-primary/20 hover:bg-secondary transition-colors rounded-full backdrop-blur-md">
                  <Globe className="h-4 w-4 mr-2" />
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="en">English</SelectItem>
                  <SelectItem value="ta">Tamil</SelectItem>
                  <SelectItem value="hi">Hindi</SelectItem>
                  <SelectItem value="te">Telugu</SelectItem>
                </SelectContent>
              </Select>
              <div className="hidden md:flex items-center gap-3">
                <Button
                  variant="ghost"
                  onClick={() => setCurrentPage("login")}
                  className="font-medium text-muted-foreground hover:text-primary hover:bg-primary/5 rounded-full px-6"
                >
                  {t("login")}
                </Button>
                <Button
                  onClick={() => setCurrentPage("signup")}
                  className="bg-primary hover:bg-blue-800 text-white shadow-lg shadow-primary/25 rounded-full px-6 transition-all hover:-translate-y-0.5"
                >
                  {t("signup")}
                </Button>
              </div>
            </div>
          </FadeIn>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="pt-32 pb-20 px-6 relative overflow-hidden min-h-[90vh] flex items-center">
        {/* Background Effects */}
        <div className="absolute inset-0 bg-[#F4F7FB] -z-20" />
        <div className="absolute inset-0 opacity-[0.03] pointer-events-none -z-10" style={{ backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.65' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E")` }} />

        <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-gradient-to-b from-primary/10 to-transparent rounded-full blur-3xl -z-10 animate-pulse-soft opacity-60" />
        <div className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-gradient-to-t from-accent/10 to-transparent rounded-full blur-3xl -z-10 animate-float opacity-40" />

        <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-12 lg:gap-20 items-center z-10">
          <div className="text-left space-y-8">
            <FadeIn delay={200}>
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/80 backdrop-blur-xl border border-blue-100 text-primary text-sm font-semibold tracking-wide animate-fade-in-up shadow-sm">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-blue-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-blue-500"></span>
                </span>
                {t("heroBadge")}
              </div>
            </FadeIn>

            <FadeIn delay={300}>
              <h1 className="text-6xl sm:text-7xl lg:text-8xl font-bold text-foreground leading-[1] tracking-tighter text-balance">
                {t("heroTitle")} <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary via-blue-600 to-accent animate-gradient-x">{t("heroTitleHighlight")}</span>
              </h1>
            </FadeIn>

            <FadeIn delay={400}>
              <p className="text-xl md:text-2xl text-muted-foreground max-w-xl leading-relaxed text-pretty font-light">
                {t("heroDesc")}
              </p>
            </FadeIn>

            <FadeIn delay={500}>
              <div className="flex flex-wrap gap-4">
                <Button
                  size="lg"
                  onClick={() => setCurrentPage("signup")}
                  className="bg-primary text-white h-16 px-10 rounded-full text-xl shadow-xl shadow-primary/30 hover:shadow-2xl hover:shadow-primary/40 hover:-translate-y-1 transition-all duration-300 font-semibold"
                >
                  {t("getStarted")}
                </Button>
                <Button
                  size="lg"
                  variant="outline"
                  className="h-16 px-10 rounded-full text-xl border-2 border-slate-200 bg-white/50 backdrop-blur-sm hover:bg-white hover:border-primary/20 transition-all duration-300 font-medium"
                >
                  {t("watchDemo")}
                </Button>
              </div>
            </FadeIn>

            <FadeIn delay={600}>
              <div className="flex items-center gap-4 pt-6">
                <div className="flex -space-x-4">
                  {[1, 2, 3, 4].map((i) => (
                    <div key={i} className="h-12 w-12 rounded-full border-4 border-white bg-slate-200 shadow-md" style={{ backgroundImage: `url(https://i.pravatar.cc/100?img=${i + 15})`, backgroundSize: 'cover' }} />
                  ))}
                  <div className="h-12 w-12 rounded-full border-4 border-white bg-slate-100 flex items-center justify-center text-xs font-bold text-slate-500 shadow-md">+2k</div>
                </div>
                <div className="text-sm">
                  <div className="flex gap-1">
                    {[1, 2, 3, 4, 5].map(i => <Sparkles key={i} className="w-3 h-3 text-yellow-400 fill-yellow-400" />)}
                  </div>
                  <span className="font-bold text-foreground block mt-1">{t("stats_citizens_value")}</span>
                  <span className="text-muted-foreground">{t("stats_citizens_label")}</span>
                </div>
              </div>
            </FadeIn>
          </div>

          {/* Interactive Chat Graphic - REVERTED TO 2D FLAT STYLE (Clean & Simple) */}
          <FadeIn delay={400} direction="left">
            <div className="relative mx-auto w-full max-w-lg aspect-[4/5] bg-white rounded-[2.5rem] shadow-2xl shadow-blue-900/10 border border-slate-100 overflow-hidden flex flex-col ring-4 ring-white/50">
              {/* Window Header */}
              <div className="bg-slate-50 border-b border-slate-100 px-6 py-4 flex items-center gap-3">
                <div className="flex gap-1.5">
                  <div className="w-3 h-3 rounded-full bg-red-400" />
                  <div className="w-3 h-3 rounded-full bg-amber-400" />
                  <div className="w-3 h-3 rounded-full bg-emerald-400" />
                </div>
                <div className="text-xs font-semibold text-slate-400 ml-2">PolicyPal AI</div>
              </div>

              {/* Chat Area */}
              <div className="flex-1 p-6 space-y-6 bg-slate-50/50 relative">
                {/* Messages */}
                <div className="space-y-4">
                  {/* User Msg 1 */}
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 1 }}
                    className="flex flex-row-reverse items-end gap-3"
                  >
                    <div className="bg-primary text-white px-5 py-3 rounded-2xl rounded-tr-sm shadow-md max-w-[85%]">
                      <p className="text-sm font-medium leading-relaxed">{t("chat_user_1")}</p>
                    </div>
                  </motion.div>

                  {/* AI Reply 1 */}
                  <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: 2.5 }}
                    className="flex items-end gap-3"
                  >
                    <div className="h-8 w-8 rounded-full bg-emerald-100 flex items-center justify-center shrink-0 border border-emerald-200">
                      <Sparkles className="h-4 w-4 text-emerald-600" />
                    </div>
                    <div className="bg-white border border-slate-100 px-5 py-3 rounded-2xl rounded-tl-sm shadow-sm max-w-[90%] space-y-3">
                      <p className="text-sm text-slate-600 mb-2">{t("chat_ai_1_intro")}</p>
                      <ul className="space-y-2">
                        <li className="flex items-center gap-3 text-sm font-medium text-slate-800 bg-slate-50 p-2.5 rounded-xl border border-slate-100">
                          <CheckCircle2 className="h-4 w-4 text-emerald-500" />
                          {t("chat_ai_1_scheme_1")}
                        </li>
                        <li className="flex items-center gap-3 text-sm font-medium text-slate-800 bg-slate-50 p-2.5 rounded-xl border border-slate-100">
                          <CheckCircle2 className="h-4 w-4 text-blue-500" />
                          {t("chat_ai_1_scheme_2")}
                        </li>
                      </ul>
                    </div>
                  </motion.div>

                  {/* User Msg 2 (Animated) */}
                  {chatStep >= 1 && (
                    <motion.div
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="flex flex-row-reverse items-end gap-3"
                    >
                      <div className="bg-primary text-white px-5 py-3 rounded-2xl rounded-tr-sm shadow-md max-w-[85%]">
                        <p className="text-sm font-medium">{t("chat_user_2")}</p>
                      </div>
                    </motion.div>
                  )}

                  {/* AI Reply 2 (Animated) */}
                  {chatStep >= 2 && (
                    <motion.div
                      initial={{ opacity: 0, scale: 0.95 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ delay: 0.5 }}
                      className="flex items-end gap-3"
                    >
                      <div className="h-8 w-8 rounded-full bg-emerald-100 flex items-center justify-center shrink-0 border border-emerald-200">
                        <Sparkles className="h-4 w-4 text-emerald-600" />
                      </div>
                      <div className="bg-white border border-slate-100 px-5 py-3 rounded-2xl rounded-tl-sm shadow-sm max-w-[90%]">
                        <p className="text-sm text-slate-600">{t("chat_ai_2_text")}</p>
                        <div className="mt-3 bg-slate-100 rounded-full h-2 w-full overflow-hidden">
                          <motion.div
                            initial={{ width: 0 }}
                            animate={{ width: "60%" }}
                            transition={{ duration: 1.5, ease: "easeOut" }}
                            className="h-full bg-emerald-500"
                          />
                        </div>
                        <p className="text-[10px] text-slate-400 mt-1.5 text-right font-medium tracking-wide uppercase">{t("chat_ai_2_status")}</p>
                      </div>
                    </motion.div>
                  )}
                </div>
              </div>

              {/* Floating "Live" Badge */}
              <div className="absolute top-20 right-6 bg-white/90 backdrop-blur-md border border-slate-200 shadow-xl px-3 py-1.5 rounded-full flex items-center gap-2 animate-float">
                <div className="h-2 w-2 rounded-full bg-red-500 animate-pulse" />
                <span className="text-xs font-bold text-slate-700 tracking-wide">{t("liveDemo")}</span>
              </div>
            </div>
          </FadeIn>
        </div>
      </section>

      {/* Marquee Section */}
      <section className="py-12 bg-white/50 backdrop-blur-sm border-y border-slate-100 overflow-hidden">
        <div className="text-center mb-8">
          <span className="text-sm font-semibold text-muted-foreground uppercase tracking-widest">{t("marquee_title")}</span>
        </div>
        <div className="flex">
          <motion.div
            className="flex gap-16 items-center shrink-0"
            animate={{ x: "-50%" }}
            transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
          >
            {[...Array(2)].map((_, i) => (
              <div key={i} className="flex gap-16 items-center">
                {[
                  "Ministry of Finance", "Digital India", "Aadhaar", "Startup India", "MyGov",
                  "Ministry of Education", "National Health Authority", "PMO India"
                ].map((logo, index) => (
                  <div key={index} className="text-2xl font-bold text-slate-300 whitespace-nowrap hover:text-primary transition-colors cursor-pointer">
                    {logo}
                  </div>
                ))}
              </div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Bento Grid - FILLED & DENSER */}
      <section className="py-32 px-6 bg-slate-50 relative" ref={targetRef}>
        <div className="max-w-7xl mx-auto space-y-16">
          <div className="text-center max-w-3xl mx-auto space-y-4">
            <h2 className="text-4xl md:text-5xl font-bold tracking-tight text-foreground">Everything you need to <span className="text-primary">claim your rights</span>.</h2>
            <p className="text-xl text-muted-foreground">Powerful tools designed to simplify the complex world of government policies.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 auto-rows-[320px]">
            {/* Card 1: Smart AI (Span 2 cols, 1 row) - Reduced Height */}
            <motion.div
              style={{ y: useTransform(scrollYProgress, [0, 1], [50, 0]) }}
              className="md:col-span-2 bg-gradient-to-br from-blue-600 to-indigo-700 rounded-[2.5rem] p-10 text-white relative overflow-hidden group shadow-2xl shadow-blue-900/20 flex flex-col justify-center"
            >
              <div className="relative z-10 max-w-[60%]">
                <div className="flex items-center gap-4 mb-6">
                  <div className="h-12 w-12 rounded-xl bg-white/20 backdrop-blur-md flex items-center justify-center">
                    <Zap className="h-6 w-6 text-white" />
                  </div>
                  <h3 className="text-3xl font-bold">{t("bento_1_title")}</h3>
                </div>
                <p className="text-blue-100 text-lg leading-relaxed mb-8">{t("bento_1_desc")}</p>
                <Button className="bg-white text-blue-700 hover:bg-blue-50 border-none shadow-xl transform group-hover:scale-105 transition-all font-semibold rounded-full px-8">Try it now</Button>
              </div>

              {/* Visuals - Adjusted for shorter height */}
              <div className="absolute right-0 top-0 bottom-0 w-[40%] hidden md:block">
                <div className="absolute inset-0 bg-gradient-to-l from-indigo-800/20 to-transparent" />

                {/* Single Complex Floating Card */}
                <div className="absolute right-8 top-1/2 -translate-y-1/2 w-64 bg-white/10 backdrop-blur-xl border border-white/20 rounded-2xl p-5 shadow-2xl animate-float">
                  <div className="flex justify-between items-start mb-4">
                    <div className="h-10 w-10 rounded-full bg-emerald-500/20 flex items-center justify-center border border-emerald-500/30">
                      <Sparkles className="h-5 w-5 text-emerald-400" />
                    </div>
                    <div className="bg-emerald-500/20 text-emerald-300 text-[10px] font-bold px-2 py-1 rounded-full uppercase">Match Found</div>
                  </div>
                  <div className="space-y-3">
                    <div className="flex justify-between text-sm text-blue-100">
                      <span>Eligibility</span>
                      <span className="font-bold text-white">98%</span>
                    </div>
                    <div className="h-2 bg-white/10 rounded-full overflow-hidden">
                      <div className="h-full bg-emerald-400 w-[98%] shadow-[0_0_10px_rgba(52,211,153,0.5)]" />
                    </div>
                    <div className="flex -space-x-2 pt-2">
                      {[1, 2, 3].map(i => (
                        <div key={i} className="h-6 w-6 rounded-full bg-white/20 border border-white/30" />
                      ))}
                      <div className="h-6 w-6 rounded-full bg-white/20 border border-white/30 flex items-center justify-center text-[10px]">+5</div>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Card 2: Multilingual (1x1) */}
            <motion.div className="bg-white rounded-[2.5rem] p-8 border border-slate-100 shadow-xl relative overflow-hidden group hover:border-primary/50 transition-all hover:shadow-2xl hover:-translate-y-1 flex flex-col justify-between">
              <div>
                <div className="h-12 w-12 rounded-2xl bg-orange-50 flex items-center justify-center mb-6 text-orange-600 font-bold text-xl border border-orange-100">
                  अ
                </div>
                <h3 className="text-2xl font-bold text-slate-800 mb-2">{t("bento_2_title")}</h3>
                <p className="text-slate-500 text-sm">{t("bento_2_desc")}</p>
              </div>
              <div className="absolute -right-6 -bottom-6 opacity-5 font-bold text-[10rem] group-hover:scale-110 transition-transform rotate-12 select-none">T</div>
            </motion.div>

            {/* Card 3: Secure Locker (1x1) */}
            <motion.div className="bg-slate-900 rounded-[2.5rem] p-8 text-white relative overflow-hidden group shadow-2xl flex flex-col justify-between">
              <div>
                <div className="h-12 w-12 rounded-2xl bg-slate-800/50 flex items-center justify-center border border-slate-700 mb-6">
                  <Shield className="h-6 w-6 text-emerald-400" />
                </div>
                <h3 className="text-2xl font-bold mb-2">{t("bento_3_title")}</h3>
                <p className="text-slate-400 text-sm">{t("bento_3_desc")}</p>
              </div>
              <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.03)_1px,transparent_1px)] bg-[size:32px_32px] [mask-image:radial-gradient(ellipse_at_center,black_40%,transparent_100%)]" />
            </motion.div>

            {/* Card 4: Tracking (Span 2 cols) - WIDER */}
            <motion.div className="md:col-span-2 bg-white rounded-[2.5rem] p-10 border border-slate-100 shadow-xl relative overflow-hidden group hover:shadow-2xl transition-all flex flex-col md:flex-row gap-8 items-center">
              <div className="flex-1 space-y-4">
                <div className="flex items-center gap-3 mb-2">
                  <div className="h-12 w-12 rounded-2xl bg-purple-50 flex items-center justify-center border border-purple-100">
                    <Bell className="h-6 w-6 text-purple-600" />
                  </div>
                  <div className="bg-green-100 text-green-700 text-[10px] font-bold px-3 py-1 rounded-full uppercase tracking-wide">Live Updates</div>
                </div>
                <h3 className="text-2xl font-bold text-slate-800">{t("bento_4_title")}</h3>
                <p className="text-slate-500 max-w-sm">{t("bento_4_desc")}</p>
              </div>

              {/* Horizontal Timeline Visualization */}
              <div className="flex-1 w-full p-6 bg-slate-50 rounded-3xl border border-slate-100">
                <div className="relative">
                  {/* Progress Bar Background */}
                  <div className="absolute top-1/2 left-0 right-0 h-1 bg-slate-200 -z-10" />
                  {/* Progress Bar Fill */}
                  <motion.div
                    initial={{ width: "0%" }}
                    whileInView={{ width: "66%" }}
                    transition={{ duration: 1.5, delay: 0.5, ease: "easeInOut" }}
                    className="absolute top-1/2 left-0 h-1 bg-purple-600 -z-10"
                  />

                  <div className="flex justify-between">
                    <div className="flex flex-col items-center gap-2">
                      <div className="h-4 w-4 rounded-full bg-purple-600 ring-4 ring-white shadow-sm" />
                      <span className="text-[10px] font-bold text-slate-700">Applied</span>
                    </div>
                    <div className="flex flex-col items-center gap-2">
                      <div className="h-4 w-4 rounded-full bg-purple-600 ring-4 ring-white shadow-sm animate-pulse" />
                      <span className="text-[10px] font-bold text-purple-600">Processing</span>
                    </div>
                    <div className="flex flex-col items-center gap-2">
                      <div className="h-4 w-4 rounded-full bg-slate-300 ring-4 ring-white" />
                      <span className="text-[10px] font-bold text-slate-400">Approved</span>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 px-6 relative overflow-hidden">
        <div className="absolute inset-0 bg-primary/5 -z-10" />
        <div className="max-w-5xl mx-auto text-center space-y-8">
          <FadeIn>
            <h2 className="text-5xl md:text-7xl font-bold text-foreground tracking-tighter">{t("cta_title")}</h2>
          </FadeIn>
          <FadeIn delay={200}>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">{t("cta_desc")}</p>
          </FadeIn>
          <FadeIn delay={400}>
            <Button size="lg" onClick={() => setCurrentPage("signup")} className="h-16 px-12 rounded-full text-xl bg-foreground text-background hover:bg-foreground/90 shadow-2xl hover:scale-105 transition-all">
              {t("cta_button")} <ArrowRight className="ml-2" />
            </Button>
          </FadeIn>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-slate-900 text-slate-300 pt-20 pb-10 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-10 mb-20">
            <div className="col-span-2 space-y-6">
              <div className="flex items-center gap-2">
                <div className="h-10 w-10 rounded-xl bg-white flex items-center justify-center">
                  <Sparkles className="h-5 w-5 text-slate-900" />
                </div>
                <span className="font-bold text-2xl text-white">{t("appName")}</span>
              </div>
              <p className="leading-relaxed max-w-sm text-slate-400">
                {t("footer_desc")}
              </p>
            </div>

            {[
              { title: t("footer_col1"), links: ["Find Schemes", "Eligibility Check", "Application Tracking", "Document Locker"] },
              { title: t("footer_col2"), links: ["Success Stories", "Blog", "Community"] },
              { title: t("footer_col3"), links: ["Privacy Policy", "Terms of Service", "Grievance Redressal"] },
            ].map((col, i) => (
              <div key={i}>
                <h4 className="font-bold text-white mb-6 uppercase tracking-wider text-xs">{col.title}</h4>
                <ul className="space-y-4 text-sm">
                  {col.links.map((link) => (
                    <li key={link} className="hover:text-white transition-colors cursor-pointer">
                      {link}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          <div className="border-t border-slate-800 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-slate-500">
            <div>© 2024 {t("appName")}. All rights reserved.</div>
            <div className="flex gap-8">
              <span className="cursor-pointer hover:text-white">Privacy</span>
              <span className="cursor-pointer hover:text-white">Terms</span>
              <span className="cursor-pointer hover:text-white">Sitemap</span>
            </div>
          </div>
        </div>
      </footer>
    </div>
  )
}
