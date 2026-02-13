"use client"

import { useAppContext, useTranslation } from "@/lib/app-context"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { FadeIn, AnimatedCard } from "@/components/animations"
import {
  ArrowLeft,
  User,
  Phone,
  Globe,
  LogOut,
  ChevronRight,
  Shield,
  Bell,
  FileText,
  Clock,
} from "lucide-react"
import type { Language } from "@/lib/app-context"

export function SettingsPage() {
  const { user, setUser, language, setLanguage, setIsLoggedIn, setCurrentPage } =
    useAppContext()
  const t = useTranslation()

  const handleLogout = () => {
    setIsLoggedIn(false)
    setCurrentPage("landing")
  }

  const menuItems = [
    {
      icon: FileText,
      label: t("documents"),
      page: "documents",
      desc: "Manage your uploaded documents",
    },
    {
      icon: Clock,
      label: "Application History",
      page: "tracking",
      desc: "Track your applications",
    },
    {
      icon: Bell,
      label: t("notifications"),
      page: "notifications",
      desc: "Notification preferences",
    },
    {
      icon: Shield,
      label: "Privacy & Security",
      page: "settings",
      desc: "Manage your data",
    },
  ]

  return (
    <div className="min-h-screen bg-background pb-24">
      <div className="bg-card border-b border-border px-4 py-3 flex items-center gap-3 sticky top-0 z-10">
        <button
          onClick={() => setCurrentPage("dashboard")}
          className="h-9 w-9 rounded-full hover:bg-secondary flex items-center justify-center transition-colors"
        >
          <ArrowLeft className="h-5 w-5 text-foreground" />
        </button>
        <h1 className="font-semibold text-foreground">{t("settings")}</h1>
      </div>

      <div className="max-w-2xl mx-auto px-4 py-6">
        {/* Profile Card */}
        <AnimatedCard delay={100}>
          <div className="bg-card rounded-2xl border border-border p-6 mb-6">
            <div className="flex items-center gap-4 mb-6">
              <div className="h-16 w-16 rounded-2xl bg-primary/10 flex items-center justify-center">
                <User className="h-8 w-8 text-primary" />
              </div>
              <div>
                <h2 className="text-lg font-semibold text-foreground">
                  {user.name}
                </h2>
                <p className="text-sm text-muted-foreground">{user.phone}</p>
              </div>
            </div>

            <div className="space-y-4">
              <div>
                <Label className="text-sm font-medium text-foreground">Name</Label>
                <div className="relative mt-1.5">
                  <User className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                  <Input
                    value={user.name}
                    onChange={(e) =>
                      setUser({ ...user, name: e.target.value })
                    }
                    className="pl-10 h-12 bg-secondary/50 border-border text-foreground rounded-xl"
                  />
                </div>
              </div>
              <div>
                <Label className="text-sm font-medium text-foreground">Phone</Label>
                <div className="relative mt-1.5">
                  <Phone className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                  <Input
                    value={user.phone}
                    onChange={(e) =>
                      setUser({ ...user, phone: e.target.value })
                    }
                    className="pl-10 h-12 bg-secondary/50 border-border text-foreground rounded-xl"
                  />
                </div>
              </div>
              <div>
                <Label className="text-sm font-medium text-foreground">Language</Label>
                <Select
                  value={language}
                  onValueChange={(v) => setLanguage(v as Language)}
                >
                  <SelectTrigger className="mt-1.5 h-12 bg-secondary/50 border-border text-foreground rounded-xl">
                    <Globe className="h-4 w-4 mr-2 text-muted-foreground" />
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="en">English</SelectItem>
                    <SelectItem value="ta">Tamil</SelectItem>
                    <SelectItem value="hi">Hindi</SelectItem>
                    <SelectItem value="te">Telugu</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
          </div>
        </AnimatedCard>

        {/* Menu Items */}
        <AnimatedCard delay={250}>
          <div className="bg-card rounded-2xl border border-border overflow-hidden mb-6">
            {menuItems.map((item, i) => (
              <button
                key={item.label}
                onClick={() => setCurrentPage(item.page)}
                className={`w-full flex items-center gap-4 px-5 py-4 text-left hover:bg-secondary/50 transition-all duration-200 group ${
                  i < menuItems.length - 1 ? "border-b border-border" : ""
                }`}
              >
                <div className="h-10 w-10 rounded-xl bg-primary/10 flex items-center justify-center shrink-0 group-hover:scale-105 transition-transform">
                  <item.icon className="h-5 w-5 text-primary" />
                </div>
                <div className="flex-1">
                  <p className="font-medium text-foreground text-sm">
                    {item.label}
                  </p>
                  <p className="text-xs text-muted-foreground">{item.desc}</p>
                </div>
                <ChevronRight className="h-4 w-4 text-muted-foreground group-hover:text-primary group-hover:translate-x-1 transition-all" />
              </button>
            ))}
          </div>
        </AnimatedCard>

        {/* Logout */}
        <AnimatedCard delay={400}>
          <Button
            variant="outline"
            onClick={handleLogout}
            className="w-full h-12 rounded-xl border-destructive/30 text-destructive hover:bg-destructive/10 transition-all duration-300 bg-transparent"
          >
            <LogOut className="h-4 w-4 mr-2" />
            {t("logout")}
          </Button>
        </AnimatedCard>
      </div>
    </div>
  )
}
