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
    Filter,
    SlidersHorizontal,
    Share2,
    Clock,
    ShieldCheck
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
        <div className="min-h-screen bg-[#F4F7FB] pb-32 font-sans">
            {/* Floating Header */}
            <div className="sticky top-0 z-20 bg-white/80 backdrop-blur-xl border-b border-slate-100">
                <div className="max-w-3xl mx-auto px-4 py-4 flex items-center gap-4">
                    <button
                        onClick={() => setCurrentPage("dashboard")}
                        className="h-10 w-10 rounded-full bg-slate-100 hover:bg-slate-200 flex items-center justify-center transition-colors text-slate-600"
                    >
                        <ArrowLeft className="h-5 w-5" />
                    </button>
                    <div className="flex-1">
                        <h1 className="text-lg font-bold text-slate-900">{t("findSchemes")}</h1>
                        <p className="text-xs text-slate-500">Discover benefits curated for you</p>
                    </div>
                </div>
            </div>

            <div className="max-w-3xl mx-auto px-4 py-6 space-y-6">

                {/* Search Command Center */}
                <FadeIn delay={100}>
                    <div className="relative group">
                        <div className="absolute -inset-0.5 bg-gradient-to-r from-primary to-blue-400 rounded-2xl opacity-20 group-hover:opacity-40 transition duration-500 blur" />
                        <div className="relative flex items-center bg-white rounded-2xl p-2 shadow-xl ring-1 ring-black/5">
                            <Search className="ml-3 h-5 w-5 text-slate-400" />
                            <Input
                                value={searchQuery}
                                onChange={(e) => setSearchQuery(e.target.value)}
                                placeholder="Search by name, category, or benefit..."
                                className="border-0 bg-transparent h-12 text-base focus-visible:ring-0 placeholder:text-slate-400"
                            />
                            <button className="p-2.5 bg-slate-100 hover:bg-slate-200 rounded-xl text-slate-600 transition-colors">
                                <SlidersHorizontal className="h-5 w-5" />
                            </button>
                        </div>
                    </div>
                </FadeIn>

                {/* Category Pills */}
                <FadeIn delay={200}>
                    <div className="flex gap-2 overflow-x-auto pb-2 -mx-4 px-4 scrollbar-hide">
                        {categories.map((cat) => (
                            <button
                                key={cat}
                                onClick={() => setSelectedCategory(cat)}
                                className={`px-5 py-2.5 rounded-full text-sm font-semibold whitespace-nowrap transition-all duration-300 ${selectedCategory === cat
                                    ? "bg-slate-900 text-white shadow-lg shadow-slate-900/20"
                                    : "bg-white border border-slate-200 text-slate-600 hover:border-slate-300 hover:bg-slate-50"
                                    }`}
                            >
                                {cat}
                            </button>
                        ))}
                    </div>
                </FadeIn>

                {/* Results - Passport Style Cards */}
                <div className="grid gap-4">
                    {filteredSchemes.map((scheme, i) => {
                        const Icon = iconMap[scheme.icon] || FileText
                        const matchCount = scheme.eligibilityMatch.filter(Boolean).length
                        const total = scheme.eligibilityMatch.length
                        const percentage = Math.round((matchCount / total) * 100)

                        return (
                            <AnimatedCard key={scheme.id} delay={300 + i * 100}>
                                <button
                                    onClick={() => setSelectedScheme(scheme.id)}
                                    className="w-full bg-white rounded-3xl p-1 text-left shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-1 group relative overflow-hidden"
                                >
                                    {/* Card Content */}
                                    <div className="bg-white rounded-[1.4rem] p-6 relative z-10 h-full flex flex-col">
                                        <div className="flex justify-between items-start mb-4">
                                            <div className="flex gap-4">
                                                <div className="h-14 w-14 rounded-2xl bg-slate-50 border border-slate-100 flex items-center justify-center shrink-0 group-hover:scale-105 transition-transform duration-500">
                                                    <Icon className="h-7 w-7 text-primary" />
                                                </div>
                                                <div>
                                                    <div className="flex items-center gap-2 mb-1">
                                                        <Badge variant="outline" className="text-[10px] bg-slate-50 border-slate-200 text-slate-500 uppercase tracking-wider">{scheme.category}</Badge>
                                                        {percentage > 80 && (
                                                            <Badge className="text-[10px] bg-emerald-50 text-emerald-600 border-emerald-100 hover:bg-emerald-100">Recommended</Badge>
                                                        )}
                                                    </div>
                                                    <h3 className="text-lg font-bold text-slate-900 leading-tight group-hover:text-primary transition-colors">{scheme.name}</h3>
                                                </div>
                                            </div>
                                            <div className="h-10 w-10 rounded-full bg-slate-50 flex items-center justify-center -mr-2 -mt-2 group-hover:bg-blue-50 group-hover:text-blue-600 transition-colors">
                                                <ChevronRight className="h-5 w-5 text-slate-400 group-hover:text-blue-600" />
                                            </div>
                                        </div>

                                        <p className="text-sm text-slate-500 mb-6 line-clamp-2 leading-relaxed pl-[4.5rem] -mt-2">
                                            {scheme.shortDesc}
                                        </p>

                                        <div className="mt-auto bg-slate-50 rounded-2xl p-4 flex items-center gap-4">
                                            <div className="flex-1">
                                                <div className="flex justify-between text-xs font-semibold mb-2">
                                                    <span className="text-slate-600">Eligibility Match</span>
                                                    <span className={percentage >= 80 ? "text-emerald-600" : "text-orange-500"}>{percentage}%</span>
                                                </div>
                                                <div className="h-2 w-full bg-slate-200 rounded-full overflow-hidden">
                                                    <div
                                                        className={`h-full rounded-full transition-all duration-1000 ${percentage >= 80 ? "bg-emerald-500" : "bg-orange-500"}`}
                                                        style={{ width: `${percentage}%` }}
                                                    />
                                                </div>
                                            </div>
                                            <div className="px-4 py-2 bg-white rounded-xl border border-slate-200 text-xs font-bold text-slate-700 shadow-sm">
                                                Fast Track
                                            </div>
                                        </div>
                                    </div>

                                    {/* Gradient Border Effect on Hover */}
                                    <div className="absolute inset-0 bg-gradient-to-r from-primary via-purple-500 to-blue-500 opacity-0 group-hover:opacity-100 transition-opacity duration-500 -z-0" />
                                </button>
                            </AnimatedCard>
                        )
                    })}
                </div>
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
        <div className="min-h-screen bg-[#F4F7FB] pb-32">
            {/* Header / Nav */}
            <div className="bg-white sticky top-0 z-30 border-b border-slate-100 px-4 py-3 flex items-center gap-3 shadow-sm">
                <button
                    onClick={onBack}
                    className="h-10 w-10 rounded-full hover:bg-slate-100 flex items-center justify-center transition-colors"
                >
                    <ArrowLeft className="h-5 w-5 text-slate-600" />
                </button>
                <div className="flex-1">
                    <h1 className="font-bold text-slate-800 text-sm uppercase tracking-wide opacity-50">Scheme Details</h1>
                </div>
                <button className="h-10 w-10 rounded-full hover:bg-slate-100 flex items-center justify-center transition-colors">
                    <Share2 className="h-5 w-5 text-slate-600" />
                </button>
            </div>

            <div className="max-w-3xl mx-auto px-4 py-8 space-y-6">

                {/* Hero Card - "Identity Document" Style */}
                <AnimatedCard delay={100}>
                    <div className="bg-white rounded-[2rem] border border-slate-200 p-8 shadow-xl relative overflow-hidden">
                        <div className="absolute top-0 right-0 w-32 h-32 bg-primary/5 rounded-bl-[4rem]" />

                        <div className="relative z-10">
                            <div className="h-20 w-20 rounded-3xl bg-slate-50 border border-slate-100 flex items-center justify-center mb-6 shadow-sm">
                                <Icon className="h-10 w-10 text-primary" />
                            </div>

                            <Badge className="mb-4 bg-primary/10 text-primary hover:bg-primary/20 border-primary/20 px-3 py-1 text-xs">
                                {scheme.category}
                            </Badge>

                            <h1 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4 leading-tight">
                                {scheme.name}
                            </h1>

                            <p className="text-lg text-slate-600 leading-relaxed mb-6">
                                {scheme.fullDesc}
                            </p>

                            <div className="flex flex-wrap gap-4 pt-6 border-t border-slate-100">
                                <div className="flex items-center gap-2 text-sm text-slate-600 bg-slate-50 px-3 py-2 rounded-lg">
                                    <Clock className="h-4 w-4 text-slate-400" />
                                    <span>Takes ~20 mins</span>
                                </div>
                                <div className="flex items-center gap-2 text-sm text-slate-600 bg-slate-50 px-3 py-2 rounded-lg">
                                    <ShieldCheck className="h-4 w-4 text-slate-400" />
                                    <span>Govt Verified</span>
                                </div>
                            </div>
                        </div>
                    </div>
                </AnimatedCard>

                <div className="grid md:grid-cols-2 gap-6">
                    {/* Eligibility List */}
                    <AnimatedCard delay={200}>
                        <div className="bg-white rounded-3xl border border-slate-200 p-6 h-full">
                            <h3 className="font-bold text-slate-800 mb-6 flex items-center gap-2">
                                <Check className="h-5 w-5 text-emerald-500" />
                                Eligibility Criteria
                            </h3>
                            <div className="space-y-4">
                                {scheme.eligibility.map((item, i) => (
                                    <div key={item} className="flex gap-4 items-start group">
                                        <div className={`mt-0.5 h-6 w-6 rounded-full flex items-center justify-center shrink-0 border ${scheme.eligibilityMatch[i] ? "bg-emerald-50 border-emerald-100 text-emerald-600" : "bg-red-50 border-red-100 text-red-500"}`}>
                                            {scheme.eligibilityMatch[i] ? <Check className="h-3 w-3" /> : <X className="h-3 w-3" />}
                                        </div>
                                        <span className={`text-sm ${scheme.eligibilityMatch[i] ? "text-slate-700 font-medium" : "text-slate-400"}`}>{item}</span>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </AnimatedCard>

                    {/* Documents List */}
                    <AnimatedCard delay={300}>
                        <div className="bg-slate-900 rounded-3xl p-6 h-full text-white relative overflow-hidden">
                            <div className="absolute top-0 right-0 w-40 h-40 bg-white/5 rounded-full blur-3xl" />
                            <h3 className="font-bold mb-6 flex items-center gap-2">
                                <FileText className="h-5 w-5 text-blue-400" />
                                Required Documents
                            </h3>
                            <div className="space-y-3 relative z-10">
                                {scheme.documents.map((doc, i) => (
                                    <div key={doc} className="flex items-center gap-3 p-3 rounded-xl bg-white/10 border border-white/5 hover:bg-white/20 transition-colors">
                                        <div className="h-6 w-6 rounded-lg bg-blue-500/20 flex items-center justify-center">
                                            <span className="text-[10px] font-bold text-blue-300">{i + 1}</span>
                                        </div>
                                        <span className="text-sm text-blue-50">{doc}</span>
                                        <div className="ml-auto">
                                            {i === 0 ? <Check className="h-4 w-4 text-emerald-400" /> : <div className="h-2 w-2 rounded-full bg-white/20" />}
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </AnimatedCard>
                </div>

                {/* Step List */}
                <AnimatedCard delay={400}>
                    <div className="bg-white rounded-3xl border border-slate-200 p-8">
                        <h3 className="font-bold text-slate-800 mb-8">Application Process</h3>
                        <div className="space-y-8 relative">
                            <div className="absolute top-4 bottom-4 left-[19px] w-0.5 bg-slate-100" />
                            {scheme.steps.map((step, i) => (
                                <div key={step} className="flex gap-6 relative">
                                    <div className="h-10 w-10 rounded-full bg-white border-2 border-primary text-primary font-bold flex items-center justify-center shrink-0 z-10 shadow-sm">
                                        {i + 1}
                                    </div>
                                    <div className="pt-2">
                                        <p className="text-slate-700 font-medium leading-relaxed">{step}</p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </AnimatedCard>
            </div>

            {/* Sticky Action Bar */}
            <div className="fixed bottom-0 left-0 right-0 p-4 bg-white/80 backdrop-blur-xl border-t border-slate-200 z-40">
                <div className="max-w-3xl mx-auto flex gap-4">
                    <Button
                        variant="outline"
                        onClick={handleSave}
                        className={`flex-1 h-14 rounded-2xl text-lg font-medium transition-all ${saved ? "bg-emerald-50 text-emerald-600 border-emerald-200" : "bg-white hover:bg-slate-50"}`}
                    >
                        {saved ? (
                            <>
                                <BookmarkCheck className="mr-2 h-5 w-5" /> Saved
                            </>
                        ) : (
                            <>
                                <Bookmark className="mr-2 h-5 w-5" /> Save
                            </>
                        )}
                    </Button>
                    <Button
                        onClick={() => setCurrentPage("tracking")}
                        className="flex-[2] h-14 bg-slate-900 text-white hover:bg-slate-800 rounded-2xl text-lg font-bold shadow-xl shadow-slate-900/20"
                    >
                        Apply Now <ExternalLink className="ml-2 h-5 w-5" />
                    </Button>
                </div>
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
