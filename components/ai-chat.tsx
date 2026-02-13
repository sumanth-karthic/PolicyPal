"use client"

import { useState, useRef, useEffect } from "react"
import { useAppContext, useTranslation } from "@/lib/app-context"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { FadeIn, AnimatedCard } from "@/components/animations"
import {
  ArrowLeft,
  Send,
  Mic,
  Sparkles,
  GraduationCap,
  Wheat,
  Briefcase,
} from "lucide-react"
import type { ChatMessage } from "@/lib/app-context"

const aiResponses: Record<string, string> = {
  scholarships:
    "Based on your profile as a student in Tamil Nadu, you are eligible for: 1) National Scholarship Portal - up to Rs.50,000/year, 2) Post-Matric Scholarship for OBC students, 3) Tamil Nadu Chief Minister's Scholarship. Would you like details on any of these?",
  "farmer schemes":
    "For farmers in Tamil Nadu, I found: 1) PM-Kisan - Rs.6,000/year, 2) PM Fasal Bima Yojana - crop insurance, 3) Kisan Credit Card - easy farm loans. Shall I help you apply for PM-Kisan?",
  "job assistance":
    "Here are employment schemes for you: 1) MGNREGA - 100 days guaranteed work, 2) PM Mudra Yojana - loans for self-employment, 3) Skill India Mission - free training. Which one interests you?",
  default:
    "I can help you find government schemes based on your profile. You can ask about scholarships, farmer schemes, housing, health insurance, job assistance, and more. What would you like to know?",
}

export function AIChat() {
  const { setCurrentPage, chatMessages, addChatMessage } = useAppContext()
  const t = useTranslation()
  const [input, setInput] = useState("")
  const [isTyping, setIsTyping] = useState(false)
  const scrollRef = useRef<HTMLDivElement>(null)

  const quickQuestions = [
    { icon: GraduationCap, label: "Scholarships", query: "scholarships" },
    { icon: Wheat, label: "Farmer schemes", query: "farmer schemes" },
    { icon: Briefcase, label: "Job assistance", query: "job assistance" },
  ]

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight
    }
  }, [chatMessages, isTyping])

  const sendMessage = (text: string) => {
    if (!text.trim()) return

    const userMsg: ChatMessage = {
      id: Date.now().toString(),
      text: text.trim(),
      sender: "user",
      timestamp: new Date(),
    }
    addChatMessage(userMsg)
    setInput("")
    setIsTyping(true)

    setTimeout(() => {
      const key = text.toLowerCase().trim()
      const response =
        aiResponses[key] ||
        Object.entries(aiResponses).find(([k]) =>
          key.includes(k)
        )?.[1] ||
        aiResponses.default

      const aiMsg: ChatMessage = {
        id: (Date.now() + 1).toString(),
        text: response,
        sender: "ai",
        timestamp: new Date(),
      }
      addChatMessage(aiMsg)
      setIsTyping(false)
    }, 1500)
  }

  return (
    <div className="h-screen bg-background flex flex-col">
      {/* Header */}
      <div className="bg-card border-b border-border px-4 py-3 flex items-center gap-3 shrink-0">
        <button
          onClick={() => setCurrentPage("dashboard")}
          className="h-9 w-9 rounded-full hover:bg-secondary flex items-center justify-center transition-colors"
        >
          <ArrowLeft className="h-5 w-5 text-foreground" />
        </button>
        <div className="h-10 w-10 rounded-full bg-primary/10 flex items-center justify-center">
          <Sparkles className="h-5 w-5 text-primary" />
        </div>
        <div className="flex-1">
          <p className="font-semibold text-foreground text-sm">AI Assistant</p>
          <p className="text-xs text-accent">Online</p>
        </div>
      </div>

      {/* Messages */}
      <div
        ref={scrollRef}
        className="flex-1 overflow-y-auto px-4 py-4 space-y-4"
      >
        {chatMessages.length === 0 && (
          <FadeIn delay={100}>
            <div className="text-center py-12">
              <div className="h-16 w-16 rounded-2xl bg-primary/10 flex items-center justify-center mx-auto mb-4 animate-float">
                <Sparkles className="h-8 w-8 text-primary" />
              </div>
              <h2 className="text-xl font-semibold text-foreground mb-2">
                How can I help you?
              </h2>
              <p className="text-muted-foreground text-sm mb-8 max-w-xs mx-auto">
                Ask me about government schemes, eligibility, or how to apply
              </p>

              <div className="flex flex-wrap gap-2 justify-center">
                {quickQuestions.map((q, i) => (
                  <AnimatedCard key={q.label} delay={300 + i * 100}>
                    <button
                      onClick={() => sendMessage(q.query)}
                      className="flex items-center gap-2 px-4 py-2.5 bg-card rounded-full border border-border text-sm text-foreground hover:bg-secondary hover:border-primary/30 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-md"
                    >
                      <q.icon className="h-4 w-4 text-primary" />
                      {q.label}
                    </button>
                  </AnimatedCard>
                ))}
              </div>
            </div>
          </FadeIn>
        )}

        {chatMessages.map((msg, i) => (
          <div
            key={msg.id}
            className={`flex ${msg.sender === "user" ? "justify-end" : "justify-start"} animate-fade-in`}
          >
            <div
              className={`flex items-end gap-2 max-w-[85%] ${
                msg.sender === "user" ? "flex-row-reverse" : ""
              }`}
            >
              {msg.sender === "ai" && (
                <div className="h-7 w-7 rounded-full bg-primary/10 flex items-center justify-center shrink-0 mb-1">
                  <Sparkles className="h-3.5 w-3.5 text-primary" />
                </div>
              )}
              <div
                className={`px-4 py-3 rounded-2xl text-sm leading-relaxed transition-all ${
                  msg.sender === "user"
                    ? "bg-primary text-primary-foreground rounded-br-sm"
                    : "bg-card border border-border text-foreground rounded-bl-sm shadow-sm"
                }`}
              >
                {msg.text}
              </div>
            </div>
          </div>
        ))}

        {isTyping && (
          <div className="flex justify-start animate-fade-in">
            <div className="flex items-end gap-2">
              <div className="h-7 w-7 rounded-full bg-primary/10 flex items-center justify-center shrink-0 mb-1">
                <Sparkles className="h-3.5 w-3.5 text-primary" />
              </div>
              <div className="bg-card border border-border rounded-2xl rounded-bl-sm px-4 py-3 shadow-sm">
                <div className="flex gap-1.5">
                  <div className="h-2 w-2 rounded-full bg-muted-foreground animate-typing" />
                  <div
                    className="h-2 w-2 rounded-full bg-muted-foreground animate-typing"
                    style={{ animationDelay: "0.2s" }}
                  />
                  <div
                    className="h-2 w-2 rounded-full bg-muted-foreground animate-typing"
                    style={{ animationDelay: "0.4s" }}
                  />
                </div>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Input */}
      <div className="bg-card border-t border-border px-4 py-3 shrink-0">
        {chatMessages.length > 0 && (
          <div className="flex gap-2 overflow-x-auto pb-3 mb-2 -mx-4 px-4 scrollbar-hide">
            {quickQuestions.map((q) => (
              <button
                key={q.label}
                onClick={() => sendMessage(q.query)}
                className="flex items-center gap-1.5 px-3 py-1.5 bg-secondary rounded-full text-xs text-secondary-foreground hover:bg-primary/10 hover:text-primary transition-all duration-200 whitespace-nowrap shrink-0"
              >
                <q.icon className="h-3 w-3" />
                {q.label}
              </button>
            ))}
          </div>
        )}
        <div className="flex items-center gap-2">
          <button className="h-10 w-10 rounded-full bg-secondary flex items-center justify-center hover:bg-primary/10 transition-colors shrink-0">
            <Mic className="h-5 w-5 text-muted-foreground" />
          </button>
          <div className="flex-1 relative">
            <Input
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && sendMessage(input)}
              placeholder={t("typeMessage")}
              className="h-12 bg-secondary border-0 rounded-full pl-4 pr-12 text-foreground placeholder:text-muted-foreground"
            />
            <button
              onClick={() => sendMessage(input)}
              className="absolute right-1.5 top-1/2 -translate-y-1/2 h-9 w-9 bg-primary rounded-full flex items-center justify-center hover:bg-primary/90 transition-all duration-200 hover:scale-105 disabled:opacity-50"
              disabled={!input.trim()}
            >
              <Send className="h-4 w-4 text-primary-foreground" />
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
