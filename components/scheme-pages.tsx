"use client"

import React from "react"

import { useState } from "react"
import { useAppContext, useTranslation } from "@/lib/app-context"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { FadeIn, AnimatedCard } from "@/components/animations"
import { mockSchemes } from "@/lib/mock-data"
import {
  ArrowLeft,
  Search,
  Wheat,
  Home,
  GraduationCap,
  Briefcase,
  HeartPulse,
  HardHat,
  Check,
  X,
  ExternalLink,
  Bookmark,
  BookmarkCheck,
  FileText,
  ChevronRight,
} from "lucide-react"

const iconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  wheat: Wheat,
  home: Home,
  "graduation-cap": GraduationCap,
  briefcase: Briefcase,
  "heart-pulse": HeartPulse,
  "hard-hat": HardHat,
}

export function SchemesPage() {
  const { setCurrentPage } = useAppContext()
  const t = useTranslation()
  const [searchQuery, setSearchQuery] = useState("")
  const [selectedCategory, setSelectedCategory] = useState("All")
  const [selectedScheme, setSelectedScheme] = useState<string | null>(null)

  const categories = [
    "All",
    "Agriculture",
    "Housing",
    "Education",
    "Business",
    "Health",
    "Employment",
  ]

  const filteredSchemes = mockSchemes.filter((s) => {
    const matchesSearch =
      s.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      s.shortDesc.toLowerCase().includes(searchQuery.toLowerCase())
    const matchesCategory =
      selectedCategory === "All" || s.category === selectedCategory
    return matchesSearch && matchesCategory
  })

  if (selectedScheme) {
    return (
      <SchemeDetail
        schemeId={selectedScheme}
        onBack={() => setSelectedScheme(null)}
      />
    )
  }

  return (
    <div className="min-h-screen bg-background pb-24">
      {/* Header */}
      <div className="bg-card border-b border-border px-4 py-3 flex items-center gap-3 sticky top-0 z-10">
        <button
          onClick={() => setCurrentPage("dashboard")}
          className="h-9 w-9 rounded-full hover:bg-secondary flex items-center justify-center transition-colors"
        >
          <ArrowLeft className="h-5 w-5 text-foreground" />
        </button>
        <h1 className="font-semibold text-foreground">{t("findSchemes")}</h1>
      </div>

      <div className="max-w-2xl mx-auto px-4 py-4">
        {/* Search */}
        <FadeIn delay={100}>
          <div className="relative mb-4">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
            <Input
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search schemes..."
              className="pl-10 h-12 bg-card border-border text-foreground placeholder:text-muted-foreground rounded-xl"
            />
          </div>
        </FadeIn>

        {/* Category filters */}
        <FadeIn delay={200}>
          <div className="flex gap-2 overflow-x-auto pb-4 -mx-4 px-4 scrollbar-hide">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-4 py-2 rounded-full text-sm font-medium whitespace-nowrap transition-all duration-300 ${
                  selectedCategory === cat
                    ? "bg-primary text-primary-foreground shadow-md shadow-primary/25"
                    : "bg-card border border-border text-foreground hover:border-primary/30"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </FadeIn>

        {/* Results */}
        <div className="space-y-3">
          {filteredSchemes.map((scheme, i) => {
            const Icon = iconMap[scheme.icon] || FileText
            const matchCount = scheme.eligibilityMatch.filter(Boolean).length
            const total = scheme.eligibilityMatch.length

            return (
              <AnimatedCard key={scheme.id} delay={300 + i * 100}>
                <button
                  onClick={() => setSelectedScheme(scheme.id)}
                  className="w-full bg-card rounded-2xl border border-border p-5 text-left hover:shadow-lg hover:-translate-y-0.5 transition-all duration-300 group"
                >
                  <div className="flex items-start gap-4">
                    <div className="h-12 w-12 rounded-xl bg-primary/10 flex items-center justify-center shrink-0 group-hover:scale-110 transition-transform duration-300">
                      <Icon className="h-6 w-6 text-primary" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-start justify-between gap-2 mb-1">
                        <h3 className="font-semibold text-foreground text-sm leading-tight">
                          {scheme.name}
                        </h3>
                        <Badge
                          variant="secondary"
                          className={`shrink-0 text-xs ${
                            matchCount === total
                              ? "bg-accent/10 text-accent"
                              : "bg-warning/10 text-warning"
                          }`}
                        >
                          {matchCount}/{total} match
                        </Badge>
                      </div>
                      <p className="text-xs text-muted-foreground mb-2 line-clamp-2">
                        {scheme.shortDesc}
                      </p>
                      <div className="flex items-center gap-2">
                        <Badge
                          variant="outline"
                          className="text-xs border-border text-muted-foreground"
                        >
                          {scheme.category}
                        </Badge>
                      </div>
                    </div>
                    <ChevronRight className="h-5 w-5 text-muted-foreground group-hover:text-primary group-hover:translate-x-1 transition-all shrink-0 mt-1" />
                  </div>
                </button>
              </AnimatedCard>
            )
          })}
        </div>

        {filteredSchemes.length === 0 && (
          <FadeIn delay={300}>
            <div className="text-center py-16">
              <div className="h-16 w-16 rounded-2xl bg-secondary flex items-center justify-center mx-auto mb-4">
                <Search className="h-8 w-8 text-muted-foreground" />
              </div>
              <h3 className="font-semibold text-foreground mb-1">
                No schemes found
              </h3>
              <p className="text-sm text-muted-foreground">
                Try a different search or category
              </p>
            </div>
          </FadeIn>
        )}
      </div>
    </div>
  )
}

function SchemeDetail({
  schemeId,
  onBack,
}: {
  schemeId: string
  onBack: () => void
}) {
  const { addSavedScheme, savedSchemes, setCurrentPage } = useAppContext()
  const t = useTranslation()
  const scheme = mockSchemes.find((s) => s.id === schemeId)
  const [saved, setSaved] = useState(
    savedSchemes.some((s) => s.id === schemeId)
  )

  if (!scheme) return null

  const Icon = iconMap[scheme.icon] || FileText

  const handleSave = () => {
    if (!saved) {
      addSavedScheme({
        id: scheme.id,
        name: scheme.name,
        description: scheme.shortDesc,
        eligibility: scheme.eligibility.join(", "),
        status: "saved",
      })
      setSaved(true)
    }
  }

  return (
    <div className="min-h-screen bg-background pb-24">
      {/* Header */}
      <div className="bg-card border-b border-border px-4 py-3 flex items-center gap-3 sticky top-0 z-10">
        <button
          onClick={onBack}
          className="h-9 w-9 rounded-full hover:bg-secondary flex items-center justify-center transition-colors"
        >
          <ArrowLeft className="h-5 w-5 text-foreground" />
        </button>
        <h1 className="font-semibold text-foreground flex-1 truncate">
          Scheme Details
        </h1>
      </div>

      <div className="max-w-2xl mx-auto px-4 py-6">
        {/* Hero */}
        <AnimatedCard delay={100}>
          <div className="bg-card rounded-2xl border border-border p-6 mb-4">
            <div className="flex items-start gap-4 mb-4">
              <div className="h-14 w-14 rounded-xl bg-primary/10 flex items-center justify-center shrink-0">
                <Icon className="h-7 w-7 text-primary" />
              </div>
              <div>
                <h2 className="text-xl font-bold text-foreground mb-1">
                  {scheme.name}
                </h2>
                <Badge variant="secondary" className="text-xs bg-secondary text-secondary-foreground">
                  {scheme.category}
                </Badge>
              </div>
            </div>
            <p className="text-muted-foreground text-sm leading-relaxed">
              {scheme.fullDesc}
            </p>
          </div>
        </AnimatedCard>

        {/* Eligibility */}
        <AnimatedCard delay={200}>
          <div className="bg-card rounded-2xl border border-border p-6 mb-4">
            <h3 className="font-semibold text-foreground mb-4">
              Eligibility Check
            </h3>
            <div className="space-y-3">
              {scheme.eligibility.map((item, i) => (
                <div
                  key={item}
                  className={`flex items-center gap-3 p-3 rounded-xl transition-all duration-300 ${
                    scheme.eligibilityMatch[i]
                      ? "bg-accent/5 border border-accent/20"
                      : "bg-destructive/5 border border-destructive/20"
                  }`}
                >
                  <div
                    className={`h-6 w-6 rounded-full flex items-center justify-center ${
                      scheme.eligibilityMatch[i]
                        ? "bg-accent text-accent-foreground"
                        : "bg-destructive text-destructive-foreground"
                    }`}
                  >
                    {scheme.eligibilityMatch[i] ? (
                      <Check className="h-3.5 w-3.5" />
                    ) : (
                      <X className="h-3.5 w-3.5" />
                    )}
                  </div>
                  <span className="text-sm text-foreground">{item}</span>
                </div>
              ))}
            </div>
          </div>
        </AnimatedCard>

        {/* Documents */}
        <AnimatedCard delay={300}>
          <div className="bg-card rounded-2xl border border-border p-6 mb-4">
            <h3 className="font-semibold text-foreground mb-4">
              Documents Required
            </h3>
            <div className="space-y-2">
              {scheme.documents.map((doc) => (
                <div
                  key={doc}
                  className="flex items-center gap-3 p-3 rounded-xl bg-secondary/50"
                >
                  <FileText className="h-4 w-4 text-primary" />
                  <span className="text-sm text-foreground">{doc}</span>
                </div>
              ))}
            </div>
          </div>
        </AnimatedCard>

        {/* Steps */}
        <AnimatedCard delay={400}>
          <div className="bg-card rounded-2xl border border-border p-6 mb-6">
            <h3 className="font-semibold text-foreground mb-4">
              How to Apply
            </h3>
            <div className="space-y-4">
              {scheme.steps.map((step, i) => (
                <div key={step} className="flex gap-4">
                  <div className="flex flex-col items-center">
                    <div className="h-8 w-8 rounded-full bg-primary/10 flex items-center justify-center text-primary text-sm font-semibold">
                      {i + 1}
                    </div>
                    {i < scheme.steps.length - 1 && (
                      <div className="w-0.5 flex-1 bg-border mt-2" />
                    )}
                  </div>
                  <p className="text-sm text-foreground pt-1.5 pb-4">
                    {step}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </AnimatedCard>

        {/* Actions */}
        <FadeIn delay={500}>
          <div className="flex gap-3">
            <Button
              variant="outline"
              onClick={handleSave}
              className={`flex-1 h-12 rounded-xl transition-all duration-300 ${
                saved
                  ? "bg-accent/10 border-accent text-accent"
                  : "border-border text-foreground hover:bg-secondary"
              }`}
            >
              {saved ? (
                <BookmarkCheck className="h-4 w-4 mr-2" />
              ) : (
                <Bookmark className="h-4 w-4 mr-2" />
              )}
              {saved ? "Saved" : t("save")}
            </Button>
            <Button
              className="flex-1 h-12 bg-primary text-primary-foreground hover:bg-primary/90 rounded-xl shadow-lg shadow-primary/25 transition-all duration-300 hover:shadow-xl hover:-translate-y-0.5"
              onClick={() => setCurrentPage("tracking")}
            >
              <ExternalLink className="h-4 w-4 mr-2" />
              {t("apply")}
            </Button>
          </div>
        </FadeIn>
      </div>
    </div>
  )
}

export function SchemeDetailPage() {
  const { setCurrentPage } = useAppContext()
  return (
    <SchemeDetail schemeId="3" onBack={() => setCurrentPage("schemes")} />
  )
}
