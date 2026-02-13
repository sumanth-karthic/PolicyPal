import React from "react"
import type { Metadata, Viewport } from "next"
import { Inter } from "next/font/google"
import { AppProvider } from "@/lib/app-context"

import "./globals.css"

const _inter = Inter({ subsets: ["latin"] })

export const metadata: Metadata = {
  title: "LocalGov AI Helper - Find Government Schemes",
  description:
    "AI-powered platform to discover, understand, and apply for government schemes in your language. Find benefits for farmers, students, businesses, and more.",
}

export const viewport: Viewport = {
  themeColor: "#4338ca",
  width: "device-width",
  initialScale: 1,
  maximumScale: 1,
  userScalable: false,
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en">
      <body className="font-sans antialiased">
        <AppProvider>{children}</AppProvider>
      </body>
    </html>
  )
}
