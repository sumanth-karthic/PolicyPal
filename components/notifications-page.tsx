"use client"

import { useAppContext, useTranslation } from "@/lib/app-context"
import { Badge } from "@/components/ui/badge"
import { FadeIn, AnimatedCard } from "@/components/animations"
import {
  ArrowLeft,
  Bell,
  AlertTriangle,
  FileWarning,
  CheckCircle2,
  Clock,
} from "lucide-react"

export function NotificationsPage() {
  const { notifications, markNotificationRead, setCurrentPage } = useAppContext()
  const t = useTranslation()

  const getIcon = (title: string) => {
    if (title.toLowerCase().includes("deadline")) return Clock
    if (title.toLowerCase().includes("document")) return FileWarning
    if (title.toLowerCase().includes("update")) return CheckCircle2
    return Bell
  }

  const getIconColor = (title: string) => {
    if (title.toLowerCase().includes("deadline")) return "bg-warning/10 text-warning"
    if (title.toLowerCase().includes("document")) return "bg-destructive/10 text-destructive"
    if (title.toLowerCase().includes("update")) return "bg-accent/10 text-accent"
    return "bg-primary/10 text-primary"
  }

  return (
    <div className="min-h-screen bg-background pb-24">
      <div className="bg-card border-b border-border px-4 py-3 flex items-center gap-3 sticky top-0 z-10">
        <button
          onClick={() => setCurrentPage("dashboard")}
          className="h-9 w-9 rounded-full hover:bg-secondary flex items-center justify-center transition-colors"
        >
          <ArrowLeft className="h-5 w-5 text-foreground" />
        </button>
        <h1 className="font-semibold text-foreground">{t("notifications")}</h1>
        <Badge variant="secondary" className="ml-auto bg-secondary text-secondary-foreground">
          {notifications.filter((n) => !n.read).length} new
        </Badge>
      </div>

      <div className="max-w-2xl mx-auto px-4 py-4">
        <div className="space-y-3">
          {notifications.map((notif, i) => {
            const Icon = getIcon(notif.title)
            const iconColor = getIconColor(notif.title)

            return (
              <AnimatedCard key={notif.id} delay={100 + i * 100}>
                <button
                  onClick={() => markNotificationRead(notif.id)}
                  className={`w-full bg-card rounded-2xl border p-4 flex items-start gap-4 text-left transition-all duration-300 hover:shadow-md ${
                    notif.read
                      ? "border-border opacity-70"
                      : "border-primary/20 bg-primary/[0.02]"
                  }`}
                >
                  <div
                    className={`h-10 w-10 rounded-xl flex items-center justify-center shrink-0 ${iconColor}`}
                  >
                    <Icon className="h-5 w-5" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-0.5">
                      <h3 className="font-semibold text-foreground text-sm">
                        {notif.title}
                      </h3>
                      {!notif.read && (
                        <div className="h-2 w-2 rounded-full bg-primary animate-pulse-soft" />
                      )}
                    </div>
                    <p className="text-xs text-muted-foreground mb-1">
                      {notif.message}
                    </p>
                    <p className="text-xs text-muted-foreground/60">
                      {notif.time}
                    </p>
                  </div>
                </button>
              </AnimatedCard>
            )
          })}
        </div>

        {notifications.length === 0 && (
          <FadeIn delay={200}>
            <div className="text-center py-20">
              <div className="h-16 w-16 rounded-2xl bg-secondary flex items-center justify-center mx-auto mb-4">
                <Bell className="h-8 w-8 text-muted-foreground" />
              </div>
              <h3 className="font-semibold text-foreground mb-1">
                All caught up!
              </h3>
              <p className="text-sm text-muted-foreground">
                No new notifications
              </p>
            </div>
          </FadeIn>
        )}
      </div>
    </div>
  )
}
