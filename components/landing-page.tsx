"use client"

import { useAppContext, useTranslation } from "@/lib/app-context"
import { Button } from "@/components/ui/button"
import { FadeIn, AnimatedCard } from "@/components/animations"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import {
  Shield,
  Search,
  FileText,
  MessageCircle,
  ChevronRight,
  Sparkles,
  Globe,
  Users,
  Zap,
  ArrowRight,
} from "lucide-react"
import type { Language } from "@/lib/app-context"

export function LandingPage() {
  const { setCurrentPage, language, setLanguage } = useAppContext()
  const t = useTranslation()

  const features = [
    {
      icon: Search,
      title: "Smart Scheme Search",
      desc: "AI finds the best schemes for your profile automatically",
    },
    {
      icon: MessageCircle,
      title: "Chat Assistant",
      desc: "Ask questions in your own language and get instant help",
    },
    {
      icon: FileText,
      title: "Easy Applications",
      desc: "Step-by-step guidance to apply for any scheme",
    },
    {
      icon: Shield,
      title: "Secure & Private",
      desc: "Your data is safe and never shared with third parties",
    },
  ]

  const stats = [
    { value: "500+", label: "Government Schemes" },
    { value: "10L+", label: "Citizens Helped" },
    { value: "28", label: "States Covered" },
    { value: "4", label: "Languages" },
  ]

  return (
    <div className="min-h-screen bg-background">
      {/* Navbar */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-card/80 backdrop-blur-xl border-b border-border">
        <div className="max-w-7xl mx-auto flex items-center justify-between px-4 py-3">
          <FadeIn direction="left" delay={0}>
            <div className="flex items-center gap-2">
              <div className="h-9 w-9 rounded-lg bg-primary flex items-center justify-center">
                <Sparkles className="h-5 w-5 text-primary-foreground" />
              </div>
              <span className="font-bold text-lg text-foreground">{t("appName")}</span>
            </div>
          </FadeIn>
          <FadeIn direction="right" delay={100}>
            <div className="flex items-center gap-3">
              <Select
                value={language}
                onValueChange={(v) => setLanguage(v as Language)}
              >
                <SelectTrigger className="w-[110px] h-9 text-sm bg-secondary text-secondary-foreground border-border">
                  <Globe className="h-4 w-4 mr-1" />
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="en">English</SelectItem>
                  <SelectItem value="ta">Tamil</SelectItem>
                  <SelectItem value="hi">Hindi</SelectItem>
                  <SelectItem value="te">Telugu</SelectItem>
                </SelectContent>
              </Select>
              <Button
                variant="outline"
                size="sm"
                onClick={() => setCurrentPage("login")}
                className="hidden sm:inline-flex border-border text-foreground hover:bg-secondary"
              >
                {t("login")}
              </Button>
              <Button
                size="sm"
                onClick={() => setCurrentPage("signup")}
                className="bg-primary text-primary-foreground hover:bg-primary/90"
              >
                {t("signup")}
              </Button>
            </div>
          </FadeIn>
        </div>
      </nav>

      {/* Hero */}
      <section className="pt-24 pb-16 px-4 relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,hsl(234_89%_56%/0.08),transparent_60%)]" />
        <div className="max-w-4xl mx-auto text-center relative">
          <FadeIn delay={200}>
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 text-primary text-sm font-medium mb-6">
              <Sparkles className="h-4 w-4" />
              <span>AI-Powered Government Scheme Finder</span>
            </div>
          </FadeIn>
          <FadeIn delay={300}>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-foreground leading-tight mb-6 text-balance">
              {t("tagline")}
            </h1>
          </FadeIn>
          <FadeIn delay={400}>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto mb-8 leading-relaxed text-pretty">
              Discover government schemes you are eligible for. Our AI assistant
              helps you find, understand, and apply for benefits in your
              language.
            </p>
          </FadeIn>
          <FadeIn delay={500}>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button
                size="lg"
                onClick={() => setCurrentPage("signup")}
                className="bg-primary text-primary-foreground hover:bg-primary/90 text-lg px-8 py-6 shadow-lg shadow-primary/25 transition-all duration-300 hover:shadow-xl hover:shadow-primary/30 hover:-translate-y-0.5"
              >
                {t("getStarted")}
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
              <Button
                size="lg"
                variant="outline"
                onClick={() => setCurrentPage("login")}
                className="text-lg px-8 py-6 border-border text-foreground hover:bg-secondary transition-all duration-300 hover:-translate-y-0.5"
              >
                {t("login")}
              </Button>
            </div>
          </FadeIn>

          {/* Floating illustration cards */}
          <FadeIn delay={700}>
            <div className="mt-16 relative">
              <div className="bg-card rounded-2xl border border-border shadow-2xl shadow-primary/5 p-6 sm:p-8 max-w-3xl mx-auto">
                <div className="flex items-center gap-3 mb-4">
                  <div className="h-3 w-3 rounded-full bg-destructive/60" />
                  <div className="h-3 w-3 rounded-full bg-warning/60" />
                  <div className="h-3 w-3 rounded-full bg-accent/60" />
                </div>
                <div className="space-y-3">
                  <div className="flex items-start gap-3">
                    <div className="h-8 w-8 rounded-full bg-primary/10 flex items-center justify-center shrink-0 mt-1">
                      <MessageCircle className="h-4 w-4 text-primary" />
                    </div>
                    <div className="bg-secondary rounded-2xl rounded-tl-sm px-4 py-3 text-left">
                      <p className="text-sm text-secondary-foreground">
                        I am a farmer in Tamil Nadu with 2 acres of land. What
                        schemes can I apply for?
                      </p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3 flex-row-reverse">
                    <div className="h-8 w-8 rounded-full bg-accent/10 flex items-center justify-center shrink-0 mt-1">
                      <Sparkles className="h-4 w-4 text-accent" />
                    </div>
                    <div className="bg-primary/5 rounded-2xl rounded-tr-sm px-4 py-3 text-left">
                      <p className="text-sm text-foreground">
                        Based on your profile, you are eligible for 4 schemes
                        including PM-Kisan (Rs.6000/year) and Crop Insurance.
                        Would you like me to help you apply?
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </FadeIn>
        </div>
      </section>

      {/* Stats */}
      <section className="py-12 px-4 border-y border-border bg-card/50">
        <div className="max-w-5xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-6">
          {stats.map((stat, i) => (
            <AnimatedCard key={stat.label} delay={200 + i * 100}>
              <div className="text-center">
                <div className="text-3xl sm:text-4xl font-bold text-primary mb-1">
                  {stat.value}
                </div>
                <div className="text-sm text-muted-foreground">{stat.label}</div>
              </div>
            </AnimatedCard>
          ))}
        </div>
      </section>

      {/* Features */}
      <section className="py-20 px-4">
        <div className="max-w-6xl mx-auto">
          <FadeIn>
            <div className="text-center mb-14">
              <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-4 text-balance">
                Everything you need to access benefits
              </h2>
              <p className="text-muted-foreground max-w-2xl mx-auto text-pretty">
                Our platform makes it simple for every citizen to find and apply
                for government schemes they deserve.
              </p>
            </div>
          </FadeIn>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {features.map((f, i) => (
              <AnimatedCard key={f.title} delay={300 + i * 150}>
                <div className="bg-card rounded-2xl border border-border p-6 hover:shadow-lg hover:shadow-primary/5 transition-all duration-300 hover:-translate-y-1 group cursor-pointer h-full">
                  <div className="h-12 w-12 rounded-xl bg-primary/10 flex items-center justify-center mb-4 group-hover:bg-primary/20 transition-colors duration-300">
                    <f.icon className="h-6 w-6 text-primary" />
                  </div>
                  <h3 className="font-semibold text-foreground mb-2">{f.title}</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">{f.desc}</p>
                </div>
              </AnimatedCard>
            ))}
          </div>
        </div>
      </section>

      {/* How it works */}
      <section className="py-20 px-4 bg-card/50 border-y border-border">
        <div className="max-w-5xl mx-auto">
          <FadeIn>
            <div className="text-center mb-14">
              <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-4 text-balance">
                How it works
              </h2>
              <p className="text-muted-foreground">Three simple steps to find your benefits</p>
            </div>
          </FadeIn>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                step: "01",
                icon: Users,
                title: "Build Your Profile",
                desc: "Tell us about yourself - age, income, occupation, and state",
              },
              {
                step: "02",
                icon: Zap,
                title: "AI Finds Schemes",
                desc: "Our AI matches you with eligible government schemes instantly",
              },
              {
                step: "03",
                icon: FileText,
                title: "Apply with Guidance",
                desc: "Get step-by-step help to complete your application",
              },
            ].map((item, i) => (
              <AnimatedCard key={item.step} delay={300 + i * 200}>
                <div className="text-center group">
                  <div className="text-5xl font-bold text-primary/10 mb-4 group-hover:text-primary/20 transition-colors duration-500">
                    {item.step}
                  </div>
                  <div className="h-14 w-14 rounded-2xl bg-primary/10 flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform duration-300">
                    <item.icon className="h-7 w-7 text-primary" />
                  </div>
                  <h3 className="font-semibold text-foreground text-lg mb-2">{item.title}</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">{item.desc}</p>
                  {i < 2 && (
                    <ChevronRight className="h-6 w-6 text-muted-foreground/30 mx-auto mt-4 hidden md:block" />
                  )}
                </div>
              </AnimatedCard>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 px-4">
        <FadeIn>
          <div className="max-w-3xl mx-auto text-center bg-primary rounded-3xl p-10 sm:p-14 relative overflow-hidden">
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,hsl(0_0%_100%/0.1),transparent_60%)]" />
            <div className="relative">
              <h2 className="text-3xl sm:text-4xl font-bold text-primary-foreground mb-4 text-balance">
                Ready to find your benefits?
              </h2>
              <p className="text-primary-foreground/80 mb-8 text-pretty">
                Join lakhs of citizens who discovered schemes they never knew
                about.
              </p>
              <Button
                size="lg"
                onClick={() => setCurrentPage("signup")}
                className="bg-card text-primary hover:bg-card/90 text-lg px-8 py-6 shadow-lg transition-all duration-300 hover:-translate-y-0.5"
              >
                {t("getStarted")}
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
            </div>
          </div>
        </FadeIn>
      </section>

      {/* Footer */}
      <footer className="border-t border-border bg-card py-12 px-4">
        <div className="max-w-6xl mx-auto">
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8 mb-8">
            <div>
              <div className="flex items-center gap-2 mb-4">
                <div className="h-8 w-8 rounded-lg bg-primary flex items-center justify-center">
                  <Sparkles className="h-4 w-4 text-primary-foreground" />
                </div>
                <span className="font-bold text-foreground">{t("appName")}</span>
              </div>
              <p className="text-sm text-muted-foreground leading-relaxed">
                Making government schemes accessible to every citizen of India.
              </p>
            </div>
            <div>
              <h4 className="font-semibold text-foreground mb-3">Platform</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li className="hover:text-foreground transition-colors cursor-pointer">Find Schemes</li>
                <li className="hover:text-foreground transition-colors cursor-pointer">AI Assistant</li>
                <li className="hover:text-foreground transition-colors cursor-pointer">Track Applications</li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold text-foreground mb-3">Support</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li className="hover:text-foreground transition-colors cursor-pointer">Help Center</li>
                <li className="hover:text-foreground transition-colors cursor-pointer">Contact Us</li>
                <li className="hover:text-foreground transition-colors cursor-pointer">Feedback</li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold text-foreground mb-3">Legal</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li className="hover:text-foreground transition-colors cursor-pointer">Privacy Policy</li>
                <li className="hover:text-foreground transition-colors cursor-pointer">Terms of Service</li>
                <li className="hover:text-foreground transition-colors cursor-pointer">Data Security</li>
              </ul>
            </div>
          </div>
          <div className="border-t border-border pt-6 text-center text-sm text-muted-foreground">
            Made with care for the citizens of India
          </div>
        </div>
      </footer>
    </div>
  )
}
