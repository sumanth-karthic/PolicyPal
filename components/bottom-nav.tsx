"use client"

import { useAppContext, useTranslation } from "@/lib/app-context"
import { Home, MessageCircle, Bookmark, UserCircle } from "lucide-react"

export function BottomNav() {
  const { currentPage, setCurrentPage } = useAppContext()
  const t = useTranslation()

  const tabs = [
    { icon: Home, label: t("home"), page: "dashboard" },
    { icon: MessageCircle, label: t("chat"), page: "chat" },
    { icon: Bookmark, label: t("saved"), page: "saved" },
    { icon: UserCircle, label: t("profile"), page: "settings" },
  ]

  const activePage = currentPage

  return (
    <nav className="fixed bottom-0 left-0 right-0 z-50 bg-card/95 backdrop-blur-xl border-t border-border safe-area-inset-bottom">
      <div className="max-w-2xl mx-auto flex items-center justify-around px-2 py-2">
        {tabs.map((tab) => {
          const isActive =
            activePage === tab.page ||
            (tab.page === "dashboard" &&
              [
                "dashboard",
                "schemes",
                "scheme-detail",
                "documents",
                "notifications",
                "tracking",
                "profile-builder",
              ].includes(activePage))

          return (
            <button
              key={tab.page}
              onClick={() => setCurrentPage(tab.page)}
              className="flex flex-col items-center gap-1 px-4 py-2 rounded-xl transition-all duration-300 group relative"
            >
              {isActive && (
                <div className="absolute -top-2 left-1/2 -translate-x-1/2 h-1 w-6 rounded-full bg-primary transition-all duration-300" />
              )}
              <div
                className={`transition-all duration-300 ${
                  isActive
                    ? "text-primary scale-110"
                    : "text-muted-foreground group-hover:text-foreground"
                }`}
              >
                <tab.icon className="h-5 w-5" />
              </div>
              <span
                className={`text-[10px] font-medium transition-all duration-300 ${
                  isActive
                    ? "text-primary"
                    : "text-muted-foreground group-hover:text-foreground"
                }`}
              >
                {tab.label}
              </span>
            </button>
          )
        })}
      </div>
    </nav>
  )
}
