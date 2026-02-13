"use client"

import { useState, useRef } from "react"
import { useAppContext, useTranslation } from "@/lib/app-context"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { FadeIn, AnimatedCard } from "@/components/animations"
import {
  ArrowLeft,
  Upload,
  FileText,
  CheckCircle2,
  Clock,
  Loader2,
  CloudUpload,
  File,
  X,
} from "lucide-react"

export function DocumentsPage() {
  const { documents, addDocument, setCurrentPage } = useAppContext()
  const t = useTranslation()
  const fileInputRef = useRef<HTMLInputElement>(null)
  const [dragOver, setDragOver] = useState(false)
  const [uploading, setUploading] = useState(false)

  const handleUpload = (fileName: string) => {
    setUploading(true)
    setTimeout(() => {
      addDocument({
        id: Date.now().toString(),
        name: fileName,
        type: "Document",
        status: "uploaded",
      })
      setUploading(false)
    }, 1500)
  }

  const statusConfig = {
    uploaded: {
      icon: CloudUpload,
      color: "bg-primary/10 text-primary",
      label: "Uploaded",
    },
    processing: {
      icon: Clock,
      color: "bg-warning/10 text-warning",
      label: "Processing",
    },
    verified: {
      icon: CheckCircle2,
      color: "bg-accent/10 text-accent",
      label: "Verified",
    },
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
        <h1 className="font-semibold text-foreground">{t("documents")}</h1>
      </div>

      <div className="max-w-2xl mx-auto px-4 py-6">
        {/* Upload Area */}
        <AnimatedCard delay={100}>
          <div
            className={`bg-card rounded-2xl border-2 border-dashed p-8 text-center transition-all duration-300 cursor-pointer mb-6 ${
              dragOver
                ? "border-primary bg-primary/5 scale-[1.01]"
                : "border-border hover:border-primary/40"
            }`}
            onClick={() => fileInputRef.current?.click()}
            onDragOver={(e) => {
              e.preventDefault()
              setDragOver(true)
            }}
            onDragLeave={() => setDragOver(false)}
            onDrop={(e) => {
              e.preventDefault()
              setDragOver(false)
              const file = e.dataTransfer.files[0]
              if (file) handleUpload(file.name)
            }}
          >
            <input
              ref={fileInputRef}
              type="file"
              className="hidden"
              accept=".pdf,.jpg,.jpeg,.png"
              onChange={(e) => {
                const file = e.target.files?.[0]
                if (file) handleUpload(file.name)
              }}
            />
            <div className="h-16 w-16 rounded-2xl bg-primary/10 flex items-center justify-center mx-auto mb-4">
              {uploading ? (
                <Loader2 className="h-8 w-8 text-primary animate-spin" />
              ) : (
                <Upload className="h-8 w-8 text-primary" />
              )}
            </div>
            <h3 className="font-semibold text-foreground mb-1">
              {uploading ? "Uploading..." : "Upload Document"}
            </h3>
            <p className="text-sm text-muted-foreground mb-4">
              Drag & drop or click to browse
            </p>
            <div className="flex gap-2 justify-center flex-wrap">
              {["PDF", "JPG", "PNG"].map((fmt) => (
                <Badge key={fmt} variant="secondary" className="text-xs bg-secondary text-secondary-foreground">
                  {fmt}
                </Badge>
              ))}
            </div>
          </div>
        </AnimatedCard>

        {/* Documents list */}
        <FadeIn delay={200}>
          <h2 className="font-semibold text-foreground mb-3">
            Uploaded Documents
          </h2>
        </FadeIn>

        <div className="space-y-3">
          {documents.map((doc, i) => {
            const config = statusConfig[doc.status]
            const StatusIcon = config.icon

            return (
              <AnimatedCard key={doc.id} delay={300 + i * 100}>
                <div className="bg-card rounded-2xl border border-border p-4 flex items-center gap-4 hover:shadow-md transition-all duration-300">
                  <div className="h-11 w-11 rounded-xl bg-primary/10 flex items-center justify-center shrink-0">
                    <File className="h-5 w-5 text-primary" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="font-medium text-foreground text-sm truncate">
                      {doc.name}
                    </p>
                    <p className="text-xs text-muted-foreground">{doc.type}</p>
                  </div>
                  <Badge className={`text-xs shrink-0 ${config.color}`}>
                    <StatusIcon className="h-3 w-3 mr-1" />
                    {config.label}
                  </Badge>
                </div>
              </AnimatedCard>
            )
          })}
        </div>

        {documents.length === 0 && (
          <FadeIn delay={300}>
            <div className="text-center py-12">
              <div className="h-14 w-14 rounded-2xl bg-secondary flex items-center justify-center mx-auto mb-3">
                <FileText className="h-7 w-7 text-muted-foreground" />
              </div>
              <p className="text-sm text-muted-foreground">
                No documents uploaded yet
              </p>
            </div>
          </FadeIn>
        )}
      </div>
    </div>
  )
}
