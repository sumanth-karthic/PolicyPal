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
} from "lucide-react"

export function Dashboard() {
  const { user, setCurrentPage, notifications } = useAppContext()
  const t = useTranslation()
  const unreadCount = notifications.filter((n) => !n.read).length

  const quickActions = [
    {
      icon: Search,
      label: t("findSchemes"),
      page: "schemes",
      color: "bg-primary/10 text-primary",
      hoverColor: "hover:bg-primary/20",
    },
    {
      icon: FileText,
      label: t("uploadDocuments"),
      page: "documents",
      color: "bg-accent/10 text-accent",
      hoverColor: "hover:bg-accent/20",
    },
    {
      icon: Bookmark,
      label: t("savedSchemes"),
      page: "saved",
      color: "bg-warning/10 text-warning",
      hoverColor: "hover:bg-warning/20",
    },
    {
      icon: UserCircle,
      label: t("profile"),
      page: "profile-builder",
      color: "bg-destructive/10 text-destructive",
      hoverColor: "hover:bg-destructive/20",
    },
  ]

  const recentActivity = [
    {
      title: "PM Kisan Samman Nidhi",
      status: "Application submitted",
      time: "2 hours ago",
      statusColor: "text-primary",
    },
    {
      title: "Income Certificate",
      status: "Document verified",
      time: "1 day ago",
      statusColor: "text-accent",
    },
    {
      title: "Ayushman Bharat",
      status: "New scheme matched",
      time: "3 days ago",
      statusColor: "text-warning",
    },
  ]

  return (
    <div className="min-h-screen bg-background pb-24">
      {/* Header */}
      <div className="bg-primary px-4 pt-6 pb-12 relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_bottom_right,hsl(0_0%_100%/0.08),transparent_60%)]" />
        <div className="max-w-2xl mx-auto relative">
          <FadeIn direction="left" delay={0}>
            <div className="flex items-center justify-between mb-6">
              <div>
                <p className="text-primary-foreground/70 text-sm">
                  {t("greeting")},
                </p>
                <h1 className="text-2xl font-bold text-primary-foreground">
                  {user.name}
                </h1>
              </div>
              <button
                onClick={() => setCurrentPage("notifications")}
                className="relative h-10 w-10 rounded-full bg-primary-foreground/10 flex items-center justify-center hover:bg-primary-foreground/20 transition-colors"
              >
                <Bell className="h-5 w-5 text-primary-foreground" />
                {unreadCount > 0 && (
                  <span className="absolute -top-1 -right-1 h-5 w-5 bg-destructive text-destructive-foreground text-xs rounded-full flex items-center justify-center font-medium animate-bounce-in">
                    {unreadCount}
                  </span>
                )}
              </button>
            </div>
          </FadeIn>

          {/* Search */}
          <FadeIn delay={150}>
            <div
              className="relative cursor-pointer"
              onClick={() => setCurrentPage("chat")}
            >
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
              <Input
                readOnly
                placeholder={t("search")}
                className="pl-12 pr-12 h-14 bg-card border-0 text-foreground placeholder:text-muted-foreground rounded-2xl shadow-lg cursor-pointer text-base"
              />
              <div className="absolute right-3 top-1/2 -translate-y-1/2">
                <div className="h-8 w-8 rounded-lg bg-primary flex items-center justify-center">
                  <Sparkles className="h-4 w-4 text-primary-foreground" />
                </div>
              </div>
            </div>
          </FadeIn>
        </div>
      </div>

      <div className="max-w-2xl mx-auto px-4 -mt-4">
        {/* Quick Actions */}
        <FadeIn delay={250}>
          <div className="grid grid-cols-2 gap-3 mb-6">
            {quickActions.map((action, i) => (
              <AnimatedCard key={action.label} delay={300 + i * 80}>
                <button
                  onClick={() => setCurrentPage(action.page)}
                  className={`w-full bg-card rounded-2xl border border-border p-5 flex flex-col items-center gap-3 transition-all duration-300 hover:shadow-lg hover:-translate-y-1 group ${action.hoverColor}`}
                >
                  <div
                    className={`h-12 w-12 rounded-xl ${action.color} flex items-center justify-center group-hover:scale-110 transition-transform duration-300`}
                  >
                    <action.icon className="h-6 w-6" />
                  </div>
                  <span className="text-sm font-medium text-foreground">
                    {action.label}
                  </span>
                </button>
              </AnimatedCard>
            ))}
          </div>
        </FadeIn>

        {/* AI Chat Quick Access */}
        <AnimatedCard delay={600}>
          <button
            onClick={() => setCurrentPage("chat")}
            className="w-full bg-card rounded-2xl border border-border p-5 flex items-center gap-4 mb-6 transition-all duration-300 hover:shadow-lg hover:-translate-y-0.5 group"
          >
            <div className="h-12 w-12 rounded-xl bg-primary/10 flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
              <MessageCircle className="h-6 w-6 text-primary" />
            </div>
            <div className="text-left flex-1">
              <p className="font-medium text-foreground">Ask AI Assistant</p>
              <p className="text-sm text-muted-foreground">
                Find schemes, get help with applications
              </p>
            </div>
            <ArrowRight className="h-5 w-5 text-muted-foreground group-hover:text-primary group-hover:translate-x-1 transition-all" />
          </button>
        </AnimatedCard>

        {/* Suggested Schemes */}
        <AnimatedCard delay={700}>
          <div className="mb-6">
            <div className="flex items-center justify-between mb-3">
              <h2 className="font-semibold text-foreground flex items-center gap-2">
                <TrendingUp className="h-4 w-4 text-primary" />
                Recommended for you
              </h2>
              <button
                onClick={() => setCurrentPage("schemes")}
                className="text-sm text-primary hover:text-primary/80 transition-colors"
              >
                View all
              </button>
            </div>
            <div className="flex gap-3 overflow-x-auto pb-2 -mx-4 px-4 scrollbar-hide">
              {[
                { name: "PM Scholarship", match: "95%" },
                { name: "Mudra Yojana", match: "88%" },
                { name: "Ayushman Bharat", match: "82%" },
              ].map((scheme, i) => (
                <AnimatedCard key={scheme.name} delay={800 + i * 100}>
                  <div
                    className="min-w-[200px] bg-card rounded-xl border border-border p-4 hover:shadow-md transition-all duration-300 hover:-translate-y-0.5 cursor-pointer"
                    onClick={() => setCurrentPage("scheme-detail")}
                  >
                    <div className="text-xs font-medium text-accent mb-1">
                      {scheme.match} match
                    </div>
                    <p className="font-medium text-foreground text-sm">{scheme.name}</p>
                    <p className="text-xs text-muted-foreground mt-1">
                      Tap to view details
                    </p>
                  </div>
                </AnimatedCard>
              ))}
            </div>
          </div>
        </AnimatedCard>

        {/* Recent Activity */}
        <AnimatedCard delay={900}>
          <div>
            <h2 className="font-semibold text-foreground flex items-center gap-2 mb-3">
              <Clock className="h-4 w-4 text-primary" />
              Recent Activity
            </h2>
            <div className="space-y-3">
              {recentActivity.map((item, i) => (
                <AnimatedCard key={item.title} delay={1000 + i * 100}>
                  <div className="bg-card rounded-xl border border-border p-4 flex items-center gap-4 hover:shadow-md transition-all duration-300">
                    <div className="h-10 w-10 rounded-lg bg-secondary flex items-center justify-center shrink-0">
                      <FileText className="h-5 w-5 text-muted-foreground" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="font-medium text-foreground text-sm truncate">
                        {item.title}
                      </p>
                      <p className={`text-xs ${item.statusColor}`}>
                        {item.status}
                      </p>
                    </div>
                    <span className="text-xs text-muted-foreground shrink-0">
                      {item.time}
                    </span>
                  </div>
                </AnimatedCard>
              ))}
            </div>
          </div>
        </AnimatedCard>
      </div>
    </div>
  )
}
