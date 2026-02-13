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
  Bot,
  User,
  MoreVertical,
  Paperclip,
  Smile,
  Zap,
  CheckCircle2
} from "lucide-react"
import type { ChatMessage } from "@/lib/app-context"
import { motion, AnimatePresence } from "framer-motion"

const aiResponses: Record<string, string> = {
  scholarships:
    "Based on your profile as a student in Tamil Nadu, you are eligible for:\n\n1. **National Scholarship Portal** - up to ₹50,000/year\n2. **Post-Matric Scholarship** for OBC students\n3. **Talent Search Exam** benefits\n\nWould you like me to help you apply for the National Scholarship?",
  "farmer schemes":
    "For farmers in your district, I found these matching schemes:\n\n* **PM-Kisan Samman Nidhi**: ₹6,000 annual support\n* **Crop Insurance (PMFBY)**: Coverage against natural calamities\n* **Kisan Credit Card**: Low-interest farm loans\n\nShall I show you the document requirements for PM-Kisan?",
  "job assistance":
    "Here are verified employment opportunities:\n\n1. **MGNREGA**: 100 days of guaranteed wage employment\n2. **PMEGP**: Credit-linked subsidy for setting up new micro-enterprises\n3. **Skill India**: Free vocational training in your area\n\nWhich path looks interesting to you?",
  default:
    "I'm PolicyPal AI. I can analyze your profile to find relevant government schemes, explain eligibility criteria, or guide you through application processes. What are you looking for today?",
}

export function AIChat() {
  const { setCurrentPage, chatMessages, addChatMessage } = useAppContext()
  const t = useTranslation()
  const [input, setInput] = useState("")
  const [isTyping, setIsTyping] = useState(false)
  const scrollRef = useRef<HTMLDivElement>(null)

  const quickQuestions = [
    { icon: GraduationCap, label: "Find Scholarships", query: "scholarships" },
    { icon: Wheat, label: "Farmer Schemes", query: "farmer schemes" },
    { icon: Briefcase, label: "Job Opportunities", query: "job assistance" },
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

    // Simulate network delay and AI processing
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
    }, 2500) // Slightly longer delay to show off the typing animation
  }

  return (
    <div className="h-screen bg-[#F4F7FB] flex flex-col relative overflow-hidden font-sans">
      {/* Background Elements */}
      <div className="absolute top-0 left-0 w-full h-64 bg-slate-900 rounded-b-[3rem] shadow-2xl z-0" />
      <div className="absolute top-[-10%] right-[-5%] w-96 h-96 bg-primary/20 rounded-full blur-3xl z-0" />
      <div className="absolute top-[10%] left-[-10%] w-72 h-72 bg-blue-500/20 rounded-full blur-3xl z-0" />

      {/* Header */}
      <div className="relative z-10 px-4 py-4 shrink-0">
        <div className="flex items-center gap-4 text-white">
          <button
            onClick={() => setCurrentPage("dashboard")}
            className="h-10 w-10 rounded-full bg-white/10 hover:bg-white/20 backdrop-blur-md flex items-center justify-center transition-all border border-white/10"
          >
            <ArrowLeft className="h-5 w-5" />
          </button>
          <div className="flex-1">
            <h1 className="font-bold text-lg flex items-center gap-2">
              PolicyPal Assistant
              <div className="px-2 py-0.5 rounded-full bg-emerald-500/20 border border-emerald-500/30 text-[10px] text-emerald-300 font-medium flex items-center gap-1">
                <div className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-pulse" />
                ONLINE
              </div>
            </h1>
            <p className="text-xs text-slate-300">Powered by Govt. Data API</p>
          </div>
          <button className="h-10 w-10 rounded-full bg-white/10 hover:bg-white/20 backdrop-blur-md flex items-center justify-center transition-all border border-white/10">
            <MoreVertical className="h-5 w-5" />
          </button>
        </div>
      </div>

      {/* Chat Container */}
      <div className="flex-1 overflow-hidden relative z-10 px-4 pb-4">
        <div className="h-full bg-white/80 backdrop-blur-xl rounded-[2.5rem] shadow-2xl border border-white/50 flex flex-col overflow-hidden">

          {/* Messages Area */}
          <div
            ref={scrollRef}
            className="flex-1 overflow-y-auto p-6 space-y-6 scrollbar-thin scrollbar-thumb-slate-200 scrollbar-track-transparent"
          >
            {chatMessages.length === 0 && (
              <div className="h-full flex flex-col items-center justify-center text-center p-8 opacity-0 animate-fade-in" style={{ animationFillMode: 'forwards' }}>
                <div className="h-24 w-24 bg-gradient-to-tr from-blue-500 to-indigo-600 rounded-3xl flex items-center justify-center shadow-xl shadow-blue-500/30 mb-6 animate-float">
                  <Sparkles className="h-10 w-10 text-white" />
                </div>
                <h2 className="text-2xl font-bold text-slate-800 mb-2">Hello, I'm ready to help.</h2>
                <p className="text-slate-500 max-w-xs mb-8">Ask about any government scheme, check your eligibility, or track applications.</p>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 w-full max-w-lg">
                  {quickQuestions.map((q, i) => (
                    <motion.button
                      key={i}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.2 + i * 0.1 }}
                      onClick={() => sendMessage(q.query)}
                      className="flex items-center gap-3 p-4 bg-white border border-slate-100 rounded-2xl shadow-sm hover:shadow-md hover:border-blue-200 hover:bg-blue-50/50 transition-all group text-left"
                    >
                      <div className="h-10 w-10 rounded-full bg-slate-50 flex items-center justify-center group-hover:bg-white transition-colors">
                        <q.icon className="h-5 w-5 text-slate-500 group-hover:text-primary" />
                      </div>
                      <span className="font-semibold text-sm text-slate-700 group-hover:text-primary">{q.label}</span>
                    </motion.button>
                  ))}
                </div>
              </div>
            )}

            <AnimatePresence initial={false}>
              {chatMessages.map((msg) => (
                <motion.div
                  key={msg.id}
                  initial={{ opacity: 0, y: 10, scale: 0.95 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  className={`flex ${msg.sender === "user" ? "justify-end" : "justify-start"}`}
                >
                  <div className={`flex items-end gap-3 max-w-[85%] lg:max-w-[70%] ${msg.sender === "user" ? "flex-row-reverse" : ""}`}>

                    {/* Avatar */}
                    <div className={`h-8 w-8 rounded-full flex items-center justify-center shrink-0 shadow-sm ${msg.sender === "ai" ? "bg-gradient-to-br from-blue-500 to-indigo-600 text-white" : "bg-slate-200 text-slate-500"}`}>
                      {msg.sender === "ai" ? <Bot className="h-5 w-5" /> : <User className="h-5 w-5" />}
                    </div>

                    {/* Bubble */}
                    <div className={`p-4 rounded-2xl shadow-sm relative group text-sm leading-relaxed ${msg.sender === "user"
                        ? "bg-slate-900 text-white rounded-br-sm"
                        : "bg-white border border-slate-100 text-slate-800 rounded-bl-sm"
                      }`}>
                      <div className="whitespace-pre-wrap">{msg.text}</div>
                      <div className={`text-[10px] mt-2 opacity-50 font-medium ${msg.sender === "user" ? "text-slate-300" : "text-slate-400"}`}>
                        {msg.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                      </div>
                    </div>

                  </div>
                </motion.div>
              ))}
            </AnimatePresence>

            {/* Typing Indicator */}
            {isTyping && (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="flex justify-start items-end gap-3"
              >
                <div className="h-8 w-8 rounded-full bg-gradient-to-br from-blue-500 to-indigo-600 text-white flex items-center justify-center shrink-0 shadow-sm">
                  <Bot className="h-5 w-5" />
                </div>
                <div className="bg-white border border-slate-100 px-4 py-4 rounded-2xl rounded-bl-sm shadow-sm flex gap-1.5">
                  <div className="w-2 h-2 rounded-full bg-blue-400 animate-bounce" style={{ animationDelay: '0s' }} />
                  <div className="w-2 h-2 rounded-full bg-blue-400 animate-bounce" style={{ animationDelay: '0.15s' }} />
                  <div className="w-2 h-2 rounded-full bg-blue-400 animate-bounce" style={{ animationDelay: '0.3s' }} />
                </div>
              </motion.div>
            )}

            {/* Invisible spacer for scrolling */}
            <div ref={scrollRef} />
          </div>

          {/* Input Area */}
          <div className="p-4 bg-white/50 backdrop-blur-md border-t border-slate-100">
            <div className="relative flex items-center gap-2">
              <Button variant="ghost" size="icon" className="text-slate-400 hover:text-slate-600 hover:bg-slate-100 rounded-full shrink-0">
                <Paperclip className="h-5 w-5" />
              </Button>
              <Input
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && sendMessage(input)}
                placeholder="Type a message..."
                className="h-12 bg-white border-slate-200 rounded-full px-5 focus-visible:ring-2 focus-visible:ring-primary/20 shadow-sm"
              />
              <Button variant="ghost" size="icon" className="absolute right-14 text-slate-400 hover:text-slate-600 hover:bg-transparent">
                <Mic className="h-5 w-5" />
              </Button>
              <Button
                onClick={() => sendMessage(input)}
                disabled={!input.trim()}
                className="h-12 w-12 rounded-full bg-slate-900 hover:bg-slate-800 text-white shrink-0 shadow-lg shadow-slate-900/20 disabled:opacity-50 disabled:shadow-none transition-all"
              >
                <Send className="h-5 w-5" />
              </Button>
            </div>
            <div className="text-center mt-2">
              <p className="text-[10px] text-slate-400">PolicyPal AI can make mistakes. Verify important information.</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
