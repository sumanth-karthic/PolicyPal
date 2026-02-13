"use client"

import { useAppContext, useTranslation } from "@/lib/app-context"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { FadeIn, AnimatedCard } from "@/components/animations"
import {
  ArrowLeft,
  Bookmark,
  Trash2,
  ExternalLink,
  FileText,
} from "lucide-react"

export function SavedSchemesPage() {
  const { savedSchemes, removeSavedScheme, setCurrentPage } = useAppContext()
  const t = useTranslation()

  const statusColors: Record<string, string> = {
    saved: "bg-primary/10 text-primary",
    applied: "bg-warning/10 text-warning",
    approved: "bg-accent/10 text-accent",
    rejected: "bg-destructive/10 text-destructive",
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
        <h1 className="font-semibold text-foreground">{t("savedSchemes")}</h1>
        <Badge variant="secondary" className="ml-auto bg-secondary text-secondary-foreground">
          {savedSchemes.length}
        </Badge>
      </div>

      <div className="max-w-2xl mx-auto px-4 py-4">
        {savedSchemes.length === 0 ? (
          <FadeIn delay={200}>
            <div className="text-center py-20">
              <div className="h-16 w-16 rounded-2xl bg-secondary flex items-center justify-center mx-auto mb-4">
                <Bookmark className="h-8 w-8 text-muted-foreground" />
              </div>
              <h3 className="font-semibold text-foreground mb-1">
                No saved schemes
              </h3>
              <p className="text-sm text-muted-foreground mb-6">
                Browse schemes and save ones you like
              </p>
              <Button
                onClick={() => setCurrentPage("schemes")}
                className="bg-primary text-primary-foreground hover:bg-primary/90 rounded-xl"
              >
                {t("findSchemes")}
              </Button>
            </div>
          </FadeIn>
        ) : (
          <div className="space-y-3">
            {savedSchemes.map((scheme, i) => (
              <AnimatedCard key={scheme.id} delay={100 + i * 100}>
                <div className="bg-card rounded-2xl border border-border p-5 hover:shadow-md transition-all duration-300">
                  <div className="flex items-start gap-4">
                    <div className="h-11 w-11 rounded-xl bg-primary/10 flex items-center justify-center shrink-0">
                      <FileText className="h-5 w-5 text-primary" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-start justify-between gap-2 mb-1">
                        <h3 className="font-semibold text-foreground text-sm">
                          {scheme.name}
                        </h3>
                        <Badge
                          className={`text-xs shrink-0 ${statusColors[scheme.status]}`}
                        >
                          {scheme.status}
                        </Badge>
                      </div>
                      <p className="text-xs text-muted-foreground mb-3 line-clamp-2">
                        {scheme.description}
                      </p>
                      <div className="flex gap-2">
                        <Button
                          size="sm"
                          variant="outline"
                          onClick={() =>
                            setCurrentPage("scheme-detail")
                          }
                          className="text-xs border-border text-foreground hover:bg-secondary rounded-lg h-8"
                        >
                          <ExternalLink className="h-3 w-3 mr-1" />
                          Details
                        </Button>
                        <Button
                          size="sm"
                          variant="outline"
                          onClick={() => removeSavedScheme(scheme.id)}
                          className="text-xs border-destructive/30 text-destructive hover:bg-destructive/10 rounded-lg h-8"
                        >
                          <Trash2 className="h-3 w-3 mr-1" />
                          Remove
                        </Button>
                      </div>
                    </div>
                  </div>
                </div>
              </AnimatedCard>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
