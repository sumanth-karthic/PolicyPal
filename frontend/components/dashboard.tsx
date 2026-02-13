"use client"

import { useAppContext, useTranslation } from "@/lib/app-context"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { FadeIn, AnimatedCard } from "@/components/animations"
import {
  Search,
  FileText,
  Bookmark,
  UserCircle,
  MessageCircle,
  Bell,
  Sparkles,
  ArrowRight,
  TrendingUp,
  Clock,
  Sun,
  CloudSun,
  Zap,
  Shield,
  Briefcase
} from "lucide-react"
import { motion } from "framer-motion"

export function Dashboard() {
  const { user, setCurrentPage, notifications } = useAppContext()
  const t = useTranslation()
  const unreadCount = notifications.filter((n) => !n.read).length

  // Quick Stats for the "Morning Briefing"
  const stats = [
    { label: "Eligible Schemes", value: "12", color: "text-emerald-500", bg: "bg-emerald-500/10", icon: Zap },
    { label: "Pending Actions", value: "3", color: "text-orange-500", bg: "bg-orange-500/10", icon: Clock },
    { label: "Documents", value: "5", color: "text-blue-500", bg: "bg-blue-500/10", icon: Shield },
  ];

  const quickActions = [
    {
      icon: Search,
      label: t("findSchemes"),
      page: "schemes",
      description: "Browse 500+ Govt Schemes",
      color: "from-blue-500 to-indigo-600",
      shadow: "shadow-blue-500/20",
    },
    {
      icon: FileText,
      label: t("uploadDocuments"),
      page: "documents",
      description: "Secure Digital Locker",
      color: "from-emerald-500 to-teal-600",
      shadow: "shadow-emerald-500/20",
    },
    {
      icon: Bookmark,
      label: t("savedSchemes"),
      page: "saved",
      description: "Your Shortlisted Benefits",
      color: "from-orange-500 to-amber-600",
      shadow: "shadow-orange-500/20",
    },
    {
      icon: UserCircle,
      label: t("profile"),
      page: "profile-builder",
      description: "Update Your Details",
      color: "from-purple-500 to-pink-600",
      shadow: "shadow-purple-500/20",
    },
  ]

  const recentActivity = [
    {
      title: "PM Kisan Samman Nidhi",
      status: "Application submitted",
      time: "2 hours ago",
      icon: Zap,
      color: "bg-emerald-100 text-emerald-600",
    },
    {
      title: "Income Certificate",
      status: "Document verified",
      time: "1 day ago",
      icon: Shield,
      color: "bg-blue-100 text-blue-600",
    },
    {
      title: "Ayushman Bharat",
      status: "New scheme matched",
      time: "3 days ago",
      icon: Sparkles,
      color: "bg-purple-100 text-purple-600",
    },
  ]

  return (
    <div className="min-h-screen bg-[#F4F7FB] pb-32 font-sans selection:bg-primary/20">
      {/* Dynamic Header with Weather/Greeting */}
      <div className="bg-white sticky top-0 z-30 border-b border-slate-100/50 backdrop-blur-xl bg-white/80 supports-[backdrop-filter]:bg-white/60">
        <div className="max-w-5xl mx-auto px-6 py-4 flex items-center justify-between">
          <FadeIn delay={0}>
            <div className="flex items-center gap-3">
              <div className="h-10 w-10 rounded-full bg-gradient-to-br from-orange-100 to-amber-100 flex items-center justify-center">
                <CloudSun className="h-6 w-6 text-orange-500" />
              </div>
              <div>
                <h1 className="text-lg font-bold text-slate-800 leading-tight">Good Morning, {user.name}</h1>
                <p className="text-xs text-slate-500 font-medium">{new Date().toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' })}</p>
              </div>
            </div>
          </FadeIn>

          <div className="flex items-center gap-4">
            <div className="hidden md:flex items-center gap-2 bg-slate-100/50 rounded-full px-4 py-2 border border-slate-200/50">
              <div className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse" />
              <span className="text-xs font-semibold text-slate-600">System Online</span>
            </div>
            <button
              onClick={() => setCurrentPage("notifications")}
              className="relative h-10 w-10 rounded-full bg-white border border-slate-200 flex items-center justify-center hover:bg-slate-50 transition-colors shadow-sm"
            >
              <Bell className="h-5 w-5 text-slate-600" />
              {unreadCount > 0 && (
                <span className="absolute top-0 right-0 h-3 w-3 bg-red-500 border-2 border-white rounded-full flex items-center justify-center">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75"></span>
                </span>
              )}
            </button>
          </div>
        </div>
      </div>

      <div className="max-w-5xl mx-auto px-6 pt-8 space-y-10">

        {/* Morning Briefing Card */}
        <FadeIn delay={100}>
          <div className="relative overflow-hidden rounded-[2.5rem] bg-slate-900 p-8 text-white shadow-2xl shadow-blue-900/10">
            <div className="absolute inset-0 bg-[linear-gradient(to_right,#4f4f4f2e_1px,transparent_1px),linear-gradient(to_bottom,#4f4f4f2e_1px,transparent_1px)] bg-[size:14px_24px] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)] opacity-20" />
            <div className="absolute top-0 right-0 w-64 h-64 bg-primary/30 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />

            <div className="relative z-10 flex flex-col md:flex-row justify-between items-start md:items-center gap-8">
              <div className="space-y-2">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 text-xs font-medium backdrop-blur-md border border-white/10 w-fit">
                  <Sparkles className="h-3 w-3 text-yellow-400" />
                  <span>Daily Insight</span>
                </div>
                <h2 className="text-3xl font-bold tracking-tight">You have 3 new matches.</h2>
                <p className="text-slate-400 max-w-md">Based on your recent profile update, we found new housing schemes in your district.</p>
                <div className="pt-4 flex gap-4">
                  <Button onClick={() => setCurrentPage("schemes")} className="bg-white text-slate-900 hover:bg-blue-50 rounded-full px-6 font-semibold shadow-lg shadow-white/10">View Matches</Button>
                </div>
              </div>

              <div className="grid grid-cols-3 gap-4 w-full md:w-auto">
                {stats.map((stat, i) => (
                  <div key={i} className="bg-white/5 backdrop-blur-lg border border-white/10 rounded-2xl p-4 flex flex-col items-center justify-center min-w-[100px] hover:bg-white/10 transition-colors">
                    <stat.icon className={`h-6 w-6 mb-2 ${stat.color}`} />
                    <span className="text-2xl font-bold">{stat.value}</span>
                    <span className="text-[10px] text-slate-400 uppercase tracking-wider">{stat.label}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </FadeIn>

        {/* Floating Search Bar */}
        <FadeIn delay={200}>
          <div onClick={() => setCurrentPage("chat")} className="group relative cursor-pointer">
            <div className="absolute -inset-1 bg-gradient-to-r from-blue-600 to-purple-600 rounded-2xl blur opacity-25 group-hover:opacity-50 transition duration-1000 group-hover:duration-200" />
            <div className="relative bg-white rounded-2xl p-2 flex items-center shadow-xl ring-1 ring-slate-900/5">
              <div className="h-12 w-12 rounded-xl bg-slate-50 flex items-center justify-center text-slate-400">
                <Search className="h-6 w-6" />
              </div>
              <Input
                readOnly
                placeholder={t("search")}
                className="border-0 bg-transparent text-lg placeholder:text-slate-400 focus-visible:ring-0 h-14"
              />
              <div className="hidden md:flex items-center gap-2 px-4 border-l border-slate-100">
                <span className="text-xs text-slate-400 font-medium">Power Search</span>
                <div className="h-8 w-8 rounded-lg bg-slate-100 flex items-center justify-center font-bold text-slate-400 text-xs">⌘K</div>
              </div>
              <div className="h-12 w-12 rounded-xl bg-primary flex items-center justify-center text-white shadow-lg shadow-primary/30 mr-1 overflow-hidden relative group-hover:scale-105 transition-transform">
                <div className="absolute inset-0 bg-gradient-to-tr from-transparent to-white/20" />
                <ArrowRight className="h-6 w-6" />
              </div>
            </div>
          </div>
        </FadeIn>

        {/* Bento Grid Quick Actions */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {quickActions.map((action, i) => (
            <AnimatedCard key={action.label} delay={300 + i * 100}>
              <button
                onClick={() => setCurrentPage(action.page)}
                className="w-full h-full bg-white rounded-3xl p-6 border border-slate-100 shadow-xl shadow-slate-200/50 hover:shadow-2xl hover:shadow-slate-200/80 transition-all duration-300 hover:-translate-y-1 text-left group relative overflow-hidden"
              >
                <div className={`absolute top-0 right-0 w-32 h-32 bg-gradient-to-br ${action.color} opacity-[0.03] rounded-bl-full group-hover:scale-150 transition-transform duration-500`} />

                <div className={`h-14 w-14 rounded-2xl bg-gradient-to-br ${action.color} flex items-center justify-center text-white mb-4 ${action.shadow} group-hover:scale-110 transition-transform duration-300`}>
                  <action.icon className="h-7 w-7" />
                </div>

                <h3 className="text-lg font-bold text-slate-800 mb-1 leading-tight">{action.label}</h3>
                <p className="text-xs text-slate-400 font-medium tracking-wide">{action.description}</p>

                <div className="absolute bottom-6 right-6 opacity-0 group-hover:opacity-100 transition-opacity transform translate-x-2 group-hover:translate-x-0">
                  <ArrowRight className="h-5 w-5 text-slate-300" />
                </div>
              </button>
            </AnimatedCard>
          ))}
        </div>

        {/* Split Section: Recommended & Activity */}
        <div className="grid lg:grid-cols-3 gap-8">

          {/* Recommended Carousel */}
          <div className="lg:col-span-2 space-y-6">
            <div className="flex items-center justify-between">
              <h2 className="text-xl font-bold text-slate-800 flex items-center gap-2">
                <TrendingUp className="h-5 w-5 text-primary" />
                Recommended for you
              </h2>
              <Button variant="ghost" className="text-primary hover:bg-primary/5 rounded-full text-sm font-semibold">View All</Button>
            </div>

            <div className="grid sm:grid-cols-2 gap-4">
              {[
                { name: "PM Scholarship Scheme", match: "98%", category: "Education", amt: "₹25,000/yr" },
                { name: "Mudra Yojana Loan", match: "92%", category: "Business", amt: "Upto ₹10L" },
              ].map((scheme, i) => (
                <AnimatedCard key={i} delay={500 + i * 100}>
                  <div className="bg-white rounded-3xl p-5 border border-slate-100 shadow-lg hover:shadow-xl transition-all cursor-pointer group relative overflow-hidden" onClick={() => setCurrentPage("scheme-detail")}>
                    <div className="absolute top-0 left-0 w-1 h-full bg-primary" />
                    <div className="flex justify-between items-start mb-3">
                      <div className="px-3 py-1 rounded-full bg-emerald-50 text-emerald-600 text-[10px] font-bold uppercase tracking-wider border border-emerald-100">
                        {scheme.match} Match
                      </div>
                      <div className="h-8 w-8 rounded-full bg-slate-50 flex items-center justify-center group-hover:bg-primary group-hover:text-white transition-colors">
                        <ArrowRight className="h-4 w-4" />
                      </div>
                    </div>

                    <h3 className="font-bold text-slate-800 mb-1 group-hover:text-primary transition-colors">{scheme.name}</h3>
                    <div className="flex items-center gap-2 text-xs text-slate-500 mb-4">
                      <span>{scheme.category}</span>
                      <span>•</span>
                      <span>{scheme.amt}</span>
                    </div>

                    <div className="w-full bg-slate-100 rounded-full h-1.5 overflow-hidden">
                      <div className="h-full bg-primary" style={{ width: scheme.match }} />
                    </div>
                  </div>
                </AnimatedCard>
              ))}
            </div>

            {/* AI Assistant Promo */}
            <AnimatedCard delay={700}>
              <div
                onClick={() => setCurrentPage("chat")}
                className="bg-gradient-to-r from-indigo-500 to-purple-600 rounded-3xl p-1 text-white shadow-xl shadow-indigo-500/25 cursor-pointer hover:scale-[1.01] transition-transform"
              >
                <div className="bg-white/10 backdrop-blur-md rounded-[1.3rem] p-6 flex items-center gap-6 relative overflow-hidden">
                  <div className="absolute -right-4 -bottom-4 opacity-20">
                    <MessageCircle className="h-32 w-32" />
                  </div>
                  <div className="h-14 w-14 rounded-2xl bg-white/20 flex items-center justify-center shrink-0">
                    <Sparkles className="h-7 w-7 text-yellow-300" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold mb-1">Need help applying?</h3>
                    <p className="text-indigo-100 text-sm">Our AI agent can guide you through the process step-by-step.</p>
                  </div>
                </div>
              </div>
            </AnimatedCard>
          </div>

          {/* Recent Activity List */}
          <div className="space-y-6">
            <h2 className="text-xl font-bold text-slate-800 flex items-center gap-2">
              <Clock className="h-5 w-5 text-slate-400" />
              Recent Activity
            </h2>
            <div className="bg-white rounded-3xl border border-slate-100 shadow-xl shadow-slate-200/50 p-6 space-y-6">
              {recentActivity.map((item, i) => (
                <AnimatedCard key={i} delay={800 + i * 100}>
                  <div className="flex gap-4 relative">
                    {i < recentActivity.length - 1 && (
                      <div className="absolute top-10 left-5 bottom-[-24px] w-0.5 bg-slate-100" />
                    )}
                    <div className={`h-10 w-10 rounded-full ${item.color} flex items-center justify-center shrink-0 z-10 ring-4 ring-white`}>
                      <item.icon className="h-5 w-5" />
                    </div>
                    <div>
                      <h4 className="font-bold text-slate-800 text-sm">{item.title}</h4>
                      <p className="text-xs text-slate-500 mb-1">{item.status}</p>
                      <span className="text-[10px] text-slate-400 font-medium bg-slate-50 px-2 py-0.5 rounded-full">{item.time}</span>
                    </div>
                  </div>
                </AnimatedCard>
              ))}
              <Button variant="ghost" className="w-full text-xs text-slate-400 hover:text-slate-600 mt-2">View Full History</Button>
            </div>
          </div>
        </div>

      </div>
    </div>
  )
}
