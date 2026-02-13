"use client"

import { useAppContext } from "@/lib/app-context"
import { LandingPage } from "@/components/landing-page"
import { LoginPage, SignupPage, OTPPage } from "@/components/auth-pages"
import { Dashboard } from "@/components/dashboard"
import { AIChat } from "@/components/ai-chat"
import { ProfileBuilder } from "@/components/profile-builder"
import { SchemesPage, SchemeDetailPage } from "@/components/scheme-pages"
import { SavedSchemesPage } from "@/components/saved-schemes"
import { DocumentsPage } from "@/components/documents-page"
import { NotificationsPage } from "@/components/notifications-page"
import { TrackingPage } from "@/components/tracking-page"
import { SettingsPage } from "@/components/settings-page"
import { BottomNav } from "@/components/bottom-nav"
import { PageTransition } from "@/components/animations"

const pagesWithBottomNav = [
  "dashboard",
  "saved",
  "settings",
  "schemes",
  "scheme-detail",
  "documents",
  "notifications",
  "tracking",
  "profile-builder",
]

export default function Page() {
  const { currentPage, isLoggedIn } = useAppContext()

  const renderPage = () => {
    switch (currentPage) {
      case "landing":
        return <LandingPage />
      case "login":
        return <LoginPage />
      case "signup":
        return <SignupPage />
      case "otp":
        return <OTPPage />
      case "dashboard":
        return <Dashboard />
      case "chat":
        return <AIChat />
      case "profile-builder":
        return <ProfileBuilder />
      case "schemes":
        return <SchemesPage />
      case "scheme-detail":
        return <SchemeDetailPage />
      case "saved":
        return <SavedSchemesPage />
      case "documents":
        return <DocumentsPage />
      case "notifications":
        return <NotificationsPage />
      case "tracking":
        return <TrackingPage />
      case "settings":
        return <SettingsPage />
      default:
        return <LandingPage />
    }
  }

  const showBottomNav = isLoggedIn && pagesWithBottomNav.includes(currentPage)

  return (
    <>
      <PageTransition key={currentPage}>{renderPage()}</PageTransition>
      {showBottomNav && <BottomNav />}
    </>
  )
}
