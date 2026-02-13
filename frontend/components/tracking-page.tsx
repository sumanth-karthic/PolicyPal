"use client"

import { useAppContext } from "@/lib/app-context"
import { Badge } from "@/components/ui/badge"
import { FadeIn, AnimatedCard } from "@/components/animations"
import {
  ArrowLeft,
  CheckCircle2,
  Clock,
  FileSearch,
  XCircle,
  Send,
} from "lucide-react"

const applications = [
  {
    id: "1",
    name: "PM Kisan Samman Nidhi",
    status: "Under Review",
    steps: [
      { label: "Applied", done: true, date: "Jan 15, 2026" },
      { label: "Documents Verified", done: true, date: "Jan 18, 2026" },
      { label: "Under Review", done: false, date: "In progress" },
      { label: "Approved", done: false, date: "Pending" },
    ],
  },
  {
    id: "2",
    name: "National Scholarship Portal",
    status: "Approved",
    steps: [
      { label: "Applied", done: true, date: "Dec 10, 2025" },
      { label: "Institute Verified", done: true, date: "Dec 15, 2025" },
      { label: "Under Review", done: true, date: "Jan 2, 2026" },
      { label: "Approved", done: true, date: "Jan 10, 2026" },
    ],
  },
  {
    id: "3",
    name: "Mudra Yojana",
    status: "Rejected",
    steps: [
      { label: "Applied", done: true, date: "Nov 5, 2025" },
      { label: "Documents Verified", done: true, date: "Nov 8, 2025" },
      { label: "Under Review", done: true, date: "Nov 20, 2025" },
      { label: "Rejected", done: true, date: "Dec 1, 2025" },
    ],
  },
]

export function TrackingPage() {
  const { setCurrentPage } = useAppContext()

  const getStatusBadge = (status: string) => {
    switch (status) {
      case "Approved":
        return "bg-accent/10 text-accent"
      case "Rejected":
        return "bg-destructive/10 text-destructive"
      default:
        return "bg-warning/10 text-warning"
    }
  }

  const getStepIcon = (label: string, done: boolean, isLast: boolean) => {
    if (label === "Rejected")
      return <XCircle className="h-5 w-5 text-destructive" />
    if (label === "Approved" && done)
      return <CheckCircle2 className="h-5 w-5 text-accent" />
    if (done) return <CheckCircle2 className="h-5 w-5 text-primary" />
    if (!done && !isLast) return <Clock className="h-5 w-5 text-warning" />
    return <Clock className="h-5 w-5 text-muted-foreground" />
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
        <h1 className="font-semibold text-foreground">Application Tracking</h1>
      </div>

      <div className="max-w-2xl mx-auto px-4 py-6">
        <div className="space-y-4">
          {applications.map((app, i) => (
            <AnimatedCard key={app.id} delay={100 + i * 150}>
              <div className="bg-card rounded-2xl border border-border p-6 hover:shadow-md transition-all duration-300">
                <div className="flex items-start justify-between mb-5">
                  <div className="flex items-center gap-3">
                    <div className="h-10 w-10 rounded-xl bg-primary/10 flex items-center justify-center">
                      <Send className="h-5 w-5 text-primary" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-foreground text-sm">
                        {app.name}
                      </h3>
                    </div>
                  </div>
                  <Badge className={`text-xs ${getStatusBadge(app.status)}`}>
                    {app.status}
                  </Badge>
                </div>

                {/* Timeline */}
                <div className="space-y-0">
                  {app.steps.map((step, j) => {
                    const isLast = j === app.steps.length - 1
                    return (
                      <div key={step.label} className="flex gap-4">
                        <div className="flex flex-col items-center">
                          <div
                            className={`h-8 w-8 rounded-full flex items-center justify-center transition-all duration-500 ${
                              step.done
                                ? step.label === "Rejected"
                                  ? "bg-destructive/10"
                                  : step.label === "Approved"
                                    ? "bg-accent/10"
                                    : "bg-primary/10"
                                : "bg-secondary"
                            }`}
                          >
                            {getStepIcon(step.label, step.done, isLast)}
                          </div>
                          {!isLast && (
                            <div
                              className={`w-0.5 h-8 transition-all duration-500 ${
                                step.done ? "bg-primary/30" : "bg-border"
                              }`}
                            />
                          )}
                        </div>
                        <div className="pb-6">
                          <p
                            className={`text-sm font-medium ${
                              step.done
                                ? "text-foreground"
                                : "text-muted-foreground"
                            }`}
                          >
                            {step.label}
                          </p>
                          <p className="text-xs text-muted-foreground">
                            {step.date}
                          </p>
                        </div>
                      </div>
                    )
                  })}
                </div>
              </div>
            </AnimatedCard>
          ))}
        </div>
      </div>
    </div>
  )
}
