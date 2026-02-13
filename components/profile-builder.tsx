"use client"

import { useState } from "react"
import { useAppContext } from "@/lib/app-context"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Progress } from "@/components/ui/progress"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { FadeIn, AnimatedCard } from "@/components/animations"
import { ArrowLeft, ArrowRight, Check, UserCircle } from "lucide-react"

export function ProfileBuilder() {
  const { user, setUser, setCurrentPage } = useAppContext()
  const [step, setStep] = useState(0)
  const [form, setForm] = useState({ ...user })

  const steps = [
    { label: "Personal", fields: ["age", "gender"] },
    { label: "Work", fields: ["occupation", "income"] },
    { label: "Location", fields: ["state", "education"] },
    { label: "Category", fields: ["category"] },
  ]

  const progress = ((step + 1) / steps.length) * 100

  const updateField = (key: string, value: string) => {
    setForm((prev) => ({ ...prev, [key]: value }))
  }

  const handleNext = () => {
    if (step < steps.length - 1) {
      setStep(step + 1)
    } else {
      setUser(form)
      setCurrentPage("schemes")
    }
  }

  const renderStep = () => {
    switch (step) {
      case 0:
        return (
          <div className="space-y-5">
            <div>
              <Label className="text-sm font-medium text-foreground">Age</Label>
              <Input
                type="number"
                value={form.age}
                onChange={(e) => updateField("age", e.target.value)}
                placeholder="Enter your age"
                className="mt-1.5 h-12 bg-secondary/50 border-border text-foreground placeholder:text-muted-foreground rounded-xl"
              />
            </div>
            <div>
              <Label className="text-sm font-medium text-foreground mb-3 block">Gender</Label>
              <RadioGroup
                value={form.gender}
                onValueChange={(v) => updateField("gender", v)}
                className="flex gap-3"
              >
                {["Male", "Female", "Other"].map((g) => (
                  <label
                    key={g}
                    className={`flex-1 flex items-center justify-center gap-2 px-4 py-3 rounded-xl border cursor-pointer transition-all duration-300 ${
                      form.gender === g
                        ? "border-primary bg-primary/5 text-primary"
                        : "border-border bg-card text-foreground hover:border-primary/30"
                    }`}
                  >
                    <RadioGroupItem value={g} className="sr-only" />
                    <span className="text-sm font-medium">{g}</span>
                  </label>
                ))}
              </RadioGroup>
            </div>
          </div>
        )
      case 1:
        return (
          <div className="space-y-5">
            <div>
              <Label className="text-sm font-medium text-foreground">Occupation</Label>
              <Select
                value={form.occupation}
                onValueChange={(v) => updateField("occupation", v)}
              >
                <SelectTrigger className="mt-1.5 h-12 bg-secondary/50 border-border text-foreground rounded-xl">
                  <SelectValue placeholder="Select occupation" />
                </SelectTrigger>
                <SelectContent>
                  {["Student", "Farmer", "Self-Employed", "Salaried", "Unemployed", "Retired"].map(
                    (o) => (
                      <SelectItem key={o} value={o}>{o}</SelectItem>
                    )
                  )}
                </SelectContent>
              </Select>
            </div>
            <div>
              <Label className="text-sm font-medium text-foreground">Annual Income</Label>
              <Select
                value={form.income}
                onValueChange={(v) => updateField("income", v)}
              >
                <SelectTrigger className="mt-1.5 h-12 bg-secondary/50 border-border text-foreground rounded-xl">
                  <SelectValue placeholder="Select income range" />
                </SelectTrigger>
                <SelectContent>
                  {[
                    "Below 1 Lakh",
                    "1-2.5 Lakhs",
                    "2.5-5 Lakhs",
                    "5-10 Lakhs",
                    "Above 10 Lakhs",
                  ].map((i) => (
                    <SelectItem key={i} value={i}>{i}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>
        )
      case 2:
        return (
          <div className="space-y-5">
            <div>
              <Label className="text-sm font-medium text-foreground">State</Label>
              <Select
                value={form.state}
                onValueChange={(v) => updateField("state", v)}
              >
                <SelectTrigger className="mt-1.5 h-12 bg-secondary/50 border-border text-foreground rounded-xl">
                  <SelectValue placeholder="Select state" />
                </SelectTrigger>
                <SelectContent>
                  {[
                    "Tamil Nadu",
                    "Karnataka",
                    "Kerala",
                    "Andhra Pradesh",
                    "Maharashtra",
                    "Uttar Pradesh",
                    "Delhi",
                    "Rajasthan",
                    "Gujarat",
                    "West Bengal",
                  ].map((s) => (
                    <SelectItem key={s} value={s}>{s}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div>
              <Label className="text-sm font-medium text-foreground">Education Level</Label>
              <Select
                value={form.education}
                onValueChange={(v) => updateField("education", v)}
              >
                <SelectTrigger className="mt-1.5 h-12 bg-secondary/50 border-border text-foreground rounded-xl">
                  <SelectValue placeholder="Select education" />
                </SelectTrigger>
                <SelectContent>
                  {[
                    "Below 10th",
                    "10th Pass",
                    "12th Pass",
                    "Graduate",
                    "Post Graduate",
                    "Doctorate",
                  ].map((e) => (
                    <SelectItem key={e} value={e}>{e}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>
        )
      case 3:
        return (
          <div className="space-y-5">
            <div>
              <Label className="text-sm font-medium text-foreground mb-3 block">
                Category <span className="text-muted-foreground">(optional)</span>
              </Label>
              <RadioGroup
                value={form.category}
                onValueChange={(v) => updateField("category", v)}
                className="grid grid-cols-2 gap-3"
              >
                {["General", "OBC", "SC", "ST", "EWS", "Minority"].map((c) => (
                  <label
                    key={c}
                    className={`flex items-center justify-center gap-2 px-4 py-3 rounded-xl border cursor-pointer transition-all duration-300 ${
                      form.category === c
                        ? "border-primary bg-primary/5 text-primary"
                        : "border-border bg-card text-foreground hover:border-primary/30"
                    }`}
                  >
                    <RadioGroupItem value={c} className="sr-only" />
                    <span className="text-sm font-medium">{c}</span>
                  </label>
                ))}
              </RadioGroup>
            </div>
          </div>
        )
    }
  }

  return (
    <div className="min-h-screen bg-background pb-24">
      {/* Header */}
      <div className="bg-card border-b border-border px-4 py-3 flex items-center gap-3 sticky top-0 z-10">
        <button
          onClick={() =>
            step > 0 ? setStep(step - 1) : setCurrentPage("dashboard")
          }
          className="h-9 w-9 rounded-full hover:bg-secondary flex items-center justify-center transition-colors"
        >
          <ArrowLeft className="h-5 w-5 text-foreground" />
        </button>
        <h1 className="font-semibold text-foreground flex-1">Build Your Profile</h1>
        <span className="text-sm text-muted-foreground">
          {step + 1}/{steps.length}
        </span>
      </div>

      <div className="max-w-lg mx-auto px-4 py-6">
        {/* Progress */}
        <FadeIn delay={100}>
          <div className="mb-8">
            <div className="flex justify-between mb-2">
              {steps.map((s, i) => (
                <div
                  key={s.label}
                  className={`flex items-center gap-1.5 text-xs font-medium transition-colors duration-300 ${
                    i <= step ? "text-primary" : "text-muted-foreground"
                  }`}
                >
                  <div
                    className={`h-6 w-6 rounded-full flex items-center justify-center text-xs transition-all duration-300 ${
                      i < step
                        ? "bg-primary text-primary-foreground"
                        : i === step
                          ? "bg-primary/10 text-primary border-2 border-primary"
                          : "bg-secondary text-muted-foreground"
                    }`}
                  >
                    {i < step ? <Check className="h-3 w-3" /> : i + 1}
                  </div>
                  <span className="hidden sm:inline">{s.label}</span>
                </div>
              ))}
            </div>
            <Progress
              value={progress}
              className="h-2 bg-secondary [&>div]:bg-primary [&>div]:transition-all [&>div]:duration-500"
            />
          </div>
        </FadeIn>

        {/* Icon */}
        <AnimatedCard delay={200}>
          <div className="text-center mb-8">
            <div className="h-16 w-16 rounded-2xl bg-primary/10 flex items-center justify-center mx-auto mb-3">
              <UserCircle className="h-8 w-8 text-primary" />
            </div>
            <h2 className="text-xl font-semibold text-foreground mb-1">
              {steps[step].label} Details
            </h2>
            <p className="text-sm text-muted-foreground">
              Help us find the best schemes for you
            </p>
          </div>
        </AnimatedCard>

        {/* Form */}
        <AnimatedCard delay={300} key={step}>
          <div className="bg-card rounded-2xl border border-border p-6 mb-6">
            {renderStep()}
          </div>
        </AnimatedCard>

        {/* Navigation */}
        <FadeIn delay={400}>
          <div className="flex gap-3">
            {step > 0 && (
              <Button
                variant="outline"
                onClick={() => setStep(step - 1)}
                className="flex-1 h-12 rounded-xl border-border text-foreground hover:bg-secondary"
              >
                <ArrowLeft className="h-4 w-4 mr-2" />
                Back
              </Button>
            )}
            <Button
              onClick={handleNext}
              className="flex-1 h-12 bg-primary text-primary-foreground hover:bg-primary/90 rounded-xl shadow-lg shadow-primary/25 transition-all duration-300 hover:shadow-xl hover:-translate-y-0.5"
            >
              {step === steps.length - 1 ? "Find Schemes" : "Next"}
              <ArrowRight className="h-4 w-4 ml-2" />
            </Button>
          </div>
        </FadeIn>
      </div>
    </div>
  )
}
